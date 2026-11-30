import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuditLogsService } from './audit-logs.service';
import { QueryAuditLogsDto } from './dto/audit-log.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';
import { Roles } from '../common/decorators/role.decorator';
import { Role } from '../common/enums/role.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';

@ApiTags('ثبت‌وقایع')
@Controller({ path: 'audit-logs', version: '1' })
export class AuditLogsController {
	constructor(private readonly auditLogsService: AuditLogsService) {}

	@Post()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ثبت ثبت‌وقایع (فقط مدیر)' })
	create(
		@Body()
		body: {
			adminId?: string | null;
			action: string;
			entityType: string;
			entityId?: string | null;
			details?: string | null;
		},
	) {
		return this.auditLogsService.create(
			body.adminId ?? null,
			body.action,
			body.entityType,
			body.entityId ?? null,
			body.details ?? null,
		);
	}

	@Get()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت لیست ثبت‌وقایع' })
	findAll(@Query() dto: QueryAuditLogsDto) {
		return this.auditLogsService.findAll(dto);
	}

	@Get(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت ثبت‌وقایع بر اساس آیدی' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.auditLogsService.findOne(id);
	}
}
