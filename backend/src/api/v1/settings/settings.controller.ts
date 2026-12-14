import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	Query,
	UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SettingsService } from './settings.service';
import { CreateSettingDto } from './dto/setting.dto';
import { UpdateSettingDto } from './dto/setting.dto';
import { QuerySettingsDto } from './dto/setting.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';
import { Roles } from '../common/decorators/role.decorator';
import { Role } from '../common/enums/role.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';

@ApiTags('تنظیمات')
@Controller({ path: 'settings', version: '1' })
export class SettingsController {
	constructor(private readonly settingsService: SettingsService) {}

	@Post()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد تنظیم (فقط مدیر)' })
	create(@Body() dto: CreateSettingDto) {
		return this.settingsService.create(dto);
	}

	@Get()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت لیست تنظیمات' })
	findAll(@Query() dto: QuerySettingsDto) {
		return this.settingsService.findAll(dto);
	}

	@Get(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت تنظیم بر اساس آیدی' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.settingsService.findOne(id);
	}

	@Get('key/:key')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت تنظیم بر اساس کلید' })
	findByKey(@Param('key') key: string) {
		return this.settingsService.findByKey(key);
	}

	@Patch(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی تنظیم (فقط مدیر)' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateSettingDto) {
		return this.settingsService.update(id, dto);
	}

	@Delete(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی تنظیم (فقط مدیر)' })
	deactivate(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.settingsService.deactivate(id);
	}
}
