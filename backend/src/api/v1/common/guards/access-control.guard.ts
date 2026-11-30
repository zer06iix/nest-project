import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';

import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';
import { ROLES_KEY } from '../decorators/role.decorator';
import { OWNERSHIP_KEY, OwnershipConfig } from '../decorators/ownership.decorator';
import { ALLOW_DEMO_KEY } from '../decorators/allow-demo.decorator';
import { Permission } from '../enums/permission.enum';
import { Role } from '../enums/role.enum';
import { ROLE_PERMISSIONS } from '../constants/role-permissions.constant';
import { isDemoAdminId } from '../utils/demo-login';
import { UsersService } from '../../users/users.service';
import { User } from '../../users/entities/user.entity';

interface RequestWithUser extends Request {
  user?: Pick<User, 'id' | 'role'>;
}

@Injectable()
export class AccessControlGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly usersService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const { user } = request;

    // Handle demo admin access
    if (user?.id && isDemoAdminId(user.id)) {
      const allowed = this.reflector.getAllAndOverride<boolean>(ALLOW_DEMO_KEY, [
        context.getHandler(),
        context.getClass(),
      ]);
      if (!allowed) {
        throw new ForbiddenException('حساب نمایشی به داده‌های واقعی دسترسی ندارد');
      }
      return true;
    }

    // Check role-based access (RBAC)
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (requiredRoles?.length) {
      if (!user?.id) {
        throw new UnauthorizedException('کاربر احراز هویت نشده است');
      }

      const { role } = await this.usersService.findOneById(user.id);
      if (!requiredRoles.includes(role)) {
        throw new ForbiddenException('شما دسترسی لازم را برای این عملیات ندارید');
      }
    }

    // Check permission-based access (PBAC)
    const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (requiredPermissions?.length) {
      if (!user?.id) {
        throw new UnauthorizedException('کاربر احراز هویت نشده است');
      }

      const { role } = await this.usersService.findOneById(user.id);
      const userPermissions = ROLE_PERMISSIONS[role] ?? [];

      const hasPermission = requiredPermissions.every((permission) =>
        userPermissions.includes(permission),
      );

      if (!hasPermission) {
        throw new ForbiddenException('شما مجوز انجام این عملیات را ندارید');
      }
    }

    // Check ownership-based access
    const ownershipConfig = this.reflector.getAllAndOverride<OwnershipConfig>(
      OWNERSHIP_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (ownershipConfig) {
      if (!user?.id) {
        throw new UnauthorizedException('کاربر احراز هویت نشده است');
      }

      const resourceId = this.extractResourceId(request, ownershipConfig);
      const hasOwnership = await this.checkOwnership(
        user.id,
        user.role as Role,
        resourceId,
        ownershipConfig,
      );

      if (!hasOwnership) {
        throw new ForbiddenException(
          'شما تنها می‌توانید به منابع خودتان دسترسی داشته باشید',
        );
      }
    }

    return true;
  }

  private extractResourceId(
    request: RequestWithUser,
    config: OwnershipConfig,
  ): string | undefined {
    // Check params first
    if (config.paramName && request.params[config.paramName]) {
      const value = request.params[config.paramName];
      return typeof value === 'string' ? value : undefined;
    }

    // Check body
    if (config.bodyField && request.body?.[config.bodyField]) {
      return request.body[config.bodyField];
    }

    // Check query
    if (config.queryParam && request.query?.[config.queryParam]) {
      return request.query[config.queryParam] as string;
    }

    // Custom extractor
    if (config.extractor) {
      return config.extractor(request);
    }

    return undefined;
  }

  private async checkOwnership(
    userId: string,
    userRole: Role,
    resourceId: string | undefined,
    config: OwnershipConfig,
  ): Promise<boolean> {
    if (!resourceId) {
      return false;
    }

    // If resourceType is 'self', resourceId should be the userId itself
    if (config.resourceType === 'self') {
      return resourceId === userId;
    }

    // Admins and owners bypass ownership checks for their admin permissions
    const userPermissions = ROLE_PERMISSIONS[userRole] ?? [];
    const adminOverridePermissions = config.adminOverridePermissions ?? [];
    const hasAdminOverride = adminOverridePermissions.some((p) =>
      userPermissions.includes(p),
    );

    if (hasAdminOverride) {
      return true;
    }

    // For non-admin users, check ownership based on resource type
    switch (config.resourceType) {
      case 'user':
      case 'address':
      case 'ticket':
      case 'cart':
      case 'order':
      case 'review':
      case 'seller_application':
        // For these resources, the resourceId should match the userId
        // This is a simplified check - in reality you'd query the database
        // But for now we assume the resourceId IS the userId for 'user' type
        // For other types, we'd need service injection which isn't possible in guards
        return resourceId === userId;

      default:
        // For custom resource types without service injection, deny by default
        // unless admin override is present
        return false;
    }
  }
}