import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateAddressDto } from './dto/create-address.dto';
import { AddressesService } from './addresses.service';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { type Request } from 'express';
import { UpdateAddressDto } from './dto/update-address.dto';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { RequireOwnership } from '../common/decorators/ownership.decorator';
import { Permission } from '../common/enums/permission.enum';
import { Role } from '../common/enums/role.enum';

type AuthenticatedRequest = Request & { user: { userId: string; role: Role } };

@ApiTags('آدرس‌های کاربران')
@Controller('addresses')
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class AddressesController {
	constructor(private readonly addressesService: AddressesService) {}

	@Post()
	@ResponseMessage('آدرس با موفقیت ساخته شد')
	@ApiOperation({ summary: 'ساخت آدرس جدید' })
	async create(@Body() createAddressDto: CreateAddressDto, @Req() req: AuthenticatedRequest) {
		return await this.addressesService.create(createAddressDto, req.user.userId);
	}

	@Get(':id')
	@ResponseMessage('ادرس با موفقیت دریافت شد')
	@ApiOperation({ summary: 'دریافت یک آدرس' })
	async findOne(@Param('id') id: string) {
		return await this.addressesService.findOne(id);
	}

	@RequirePermissions(Permission.ADDRESSES_VIEW_OWN)
	@Get('user')
	@ResponseMessage('ادرس های کاربر با موفقیت دریافت شد')
	@ApiOperation({ summary: 'دریافت آدرس های کاربر درخواست کننده' })
	async findSelfAddresses(@Req() req: AuthenticatedRequest) {
		return await this.addressesService.findUserAddresses(req.user.userId);
	}

	@RequirePermissions(Permission.ADDRESSES_READ)
	@RequireOwnership({
		resourceType: 'user',
		paramName: 'id',
		adminOverridePermissions: [Permission.ADDRESSES_READ],
	})
	@Get('user/:id')
	@ResponseMessage('ادرس های کاربر با موفقیت دریافت شد')
	@ApiOperation({ summary: 'دریافت آدرس های یک کاربر توسط ادمین' })
	async findUserAddresses(@Param('id') userId: string, @Req() req: AuthenticatedRequest) {
		return await this.addressesService.findUserAddresses(userId, req.user.userId);
	}

	@RequirePermissions(Permission.ADDRESSES_READ)
	@Get()
	@ResponseMessage('ادرس های کاربران با موفقیت دریافت شد')
	@ApiOperation({ summary: 'دریافت آدرس های تمام کاربران توسط ادمین' })
	async findAllAddresses() {
		return await this.addressesService.findAllAddresses();
	}

	@RequirePermissions(Permission.ADDRESSES_UPDATE)
	@Patch(':id')
	@ResponseMessage('ادرس با موفقیت بروزرسانی شد')
	@ApiOperation({ summary: 'بروزرسانی یک آدرس' })
	async update(@Body() updateAddressDto: UpdateAddressDto, @Param('id') id: string) {
		return await this.addressesService.update(id, updateAddressDto);
	}

	@RequirePermissions(Permission.ADDRESSES_DELETE)
	@Delete(':id')
	@ResponseMessage('ادرس با موفقیت حدف شد')
	@ApiOperation({ summary: 'حدف کردن یک آدرس' })
	async remove(@Param('id') id: string) {
		await this.addressesService.remove(id);
	}
}
