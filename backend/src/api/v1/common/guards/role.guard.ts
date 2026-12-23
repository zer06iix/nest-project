import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/role.decorator';
import { UsersService } from '../../users/users.service';
import { Role } from '../enums/role.enum';
import { User } from '../../users/entities/user.entity';
import { isDemoAdminId } from '../utils/demo-login';
import { ALLOW_DEMO_KEY } from '../decorators/allow-demo.decorator';

interface RequestWithUser {
	user?: Pick<User, 'id' | 'role'>;
}

/**
 * Roles that have administrative privileges.
 * OWNER should have access to all admin endpoints.
 */
const ADMIN_PRIVILEGED_ROLES: Role[] = [Role.ADMIN, Role.OWNER];

@Injectable()
export class RoleGuard implements CanActivate {
	constructor(
		private readonly reflector: Reflector,
		private readonly userService: UsersService,
	) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const request = context.switchToHttp().getRequest<RequestWithUser>();
		const { user } = request;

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

		const requiredRoles = this.reflector.getAllAndOverride<Role | Role[]>(ROLES_KEY, [
			context.getHandler(),
			context.getClass(),
		]);
		if (!requiredRoles) return true;

		if (!user?.id) throw new ForbiddenException('کاربر احراز هویت نشده است');

		const { role } = await this.userService.findOneById(user.id);

		// Normalize to array (decorator accepts single Role)
		const rolesArray = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];

		// Check if user has any of the required roles
		const hasRequiredRole = rolesArray.some(requiredRole => {
			// If the required role is ADMIN, also allow OWNER (and ADMIN itself)
			if (requiredRole === Role.ADMIN) {
				return ADMIN_PRIVILEGED_ROLES.includes(role);
			}
			// For other roles, exact match required
			return role === requiredRole;
		});

		if (!hasRequiredRole) {
			throw new ForbiddenException('شما دسترسی لازم را برای این صفحه ندارید');
		}
		return true;
	}
}
