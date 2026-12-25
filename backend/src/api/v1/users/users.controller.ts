import {
	Controller,
	Get,
	Post,
	Body,
	Patch,
	Param,
	Delete,
	Query,
	UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUsersDto } from './dto/query-users.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { RequireOwnership } from '../common/decorators/ownership.decorator';
import { Permission } from '../common/enums/permission.enum';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../common/types/authenticated-user';

@ApiTags('کاربران')
@ApiBearerAuth('jwt')
@Controller('users')
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Post()
	@RequirePermissions(Permission.USERS_CREATE)
	@ResponseMessage('کاربر با موفقیت ساخته شد')
	@ApiOperation({ summary: 'ساخت کاربر' })
	@ApiBody({ type: CreateUserDto })
	async create(
		@Body() createUserDto: CreateUserDto,
		@CurrentUser() actor: AuthenticatedUser,
	) {
		const createUser = await this.usersService.create(createUserDto, actor.id);
		return createUser;
	}

	@Get()
	@RequirePermissions(Permission.USERS_READ)
	@ResponseMessage('لیست کاربران با موفقیت دریافت شد')
	@ApiOperation({ summary: 'دریافت کل کاربران' })
	async findAll(@Query() query: QueryUsersDto) {
		const users = await this.usersService.findAll(query.role, query.limit, query.page);
		return users;
	}

	@Get('me')
	@RequirePermissions(Permission.USERS_VIEW_OWN)
	@ResponseMessage('پروفایل کاربر با موفقیت دریافت شد')
	@ApiOperation({ summary: 'دریافت پروفایل کاربر جاری' })
	async findMe(@CurrentUser() actor: AuthenticatedUser) {
		const user = await this.usersService.findOneById(actor.id);
		return user;
	}

	@Patch('me')
	@RequirePermissions(Permission.USERS_UPDATE_OWN)
	@ResponseMessage('پروفایل کاربر با موفقیت بروزرسانی شد')
	@ApiOperation({ summary: 'بروزرسانی پروفایل کاربر جاری' })
	@ApiBody({ type: UpdateProfileDto })
	async updateMe(
		@CurrentUser() actor: AuthenticatedUser,
		@Body() updateProfileDto: UpdateProfileDto,
	) {
		const user = await this.usersService.update(actor.id, updateProfileDto, actor.id);
		return user;
	}

	@Get(':id')
	@RequirePermissions(Permission.USERS_READ)
	@RequireOwnership({
		resourceType: 'user',
		paramName: 'id',
		adminOverridePermissions: [Permission.USERS_READ],
	})
	@ResponseMessage('کاربر با موفقیت پیدا شد')
	@ApiOperation({ summary: 'دریافت یک کاربر' })
	@ApiParam({
		name: 'id',
		description: 'آیدی کاربر مورد نظر',
	})
	async findOne(@Param('id') id: string) {
		const user = await this.usersService.findOneById(id);
		return user;
	}

	@Patch(':id')
	@RequirePermissions(Permission.USERS_UPDATE)
	@RequireOwnership({
		resourceType: 'user',
		paramName: 'id',
		adminOverridePermissions: [Permission.USERS_UPDATE],
	})
	@ResponseMessage('کاربر با موفقیت بروزرسانی شد')
	@ApiOperation({ summary: 'بروزرسانی کاربر' })
	@ApiBody({ type: UpdateUserDto })
	async update(
		@Param('id') id: string,
		@Body() updateUserDto: UpdateUserDto,
		@CurrentUser() actor: AuthenticatedUser,
	) {
		const user = await this.usersService.update(id, updateUserDto, actor.id);
		return user;
	}

	@Delete(':id')
	@RequirePermissions(Permission.USERS_DELETE)
	@ResponseMessage('کاربر با موفقیت حذف شد')
	@ApiOperation({ summary: 'حذف کاربر' })
	async remove(
		@Param('id') id: string,
		@CurrentUser() actor: AuthenticatedUser,
	) {
		const user = await this.usersService.remove(id, actor.id);
		return user;
	}
}
