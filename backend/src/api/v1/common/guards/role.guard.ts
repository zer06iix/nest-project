import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/role.decorator';
import { UsersService } from '../../users/users.service';
import { Role } from '../enums/role.enum';
import { hasRole } from '@rookteen/shared';
import { User } from '../../users/entities/user.entity';
import { isDemoAdminId } from '../utils/demo-login';
import { ALLOW_DEMO_KEY } from '../decorators/allow-demo.decorator';

interface RequestWithUser {
	user?: Pick<User, 'id' | 'role'>;
}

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

		if (!hasRole(role, requiredRoles)) {
			throw new ForbiddenException('شما دسترسی لازم را برای این صفحه ندارید');
		}
		return true;
	}
}
