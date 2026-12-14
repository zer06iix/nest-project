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
import { ContentService } from './content.service';
import { CreateContentDto } from './dto/content.dto';
import { UpdateContentDto } from './dto/content.dto';
import { QueryContentDto } from './dto/content.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';
import { Roles } from '../common/decorators/role.decorator';
import { Role } from '../common/enums/role.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';

@ApiTags('محتوا')
@Controller({ path: 'content', version: '1' })
export class ContentController {
	constructor(private readonly contentService: ContentService) {}

	@Post()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد محتوا (فقط مدیر)' })
	create(@Body() dto: CreateContentDto) {
		return this.contentService.create(dto);
	}

	@Get()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت لیست محتوا' })
	findAll(@Query() dto: QueryContentDto) {
		return this.contentService.findAll(dto);
	}

	@Get(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت محتوا بر اساس آیدی' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.contentService.findOne(id);
	}

	@Patch(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی محتوا (فقط مدیر)' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateContentDto) {
		return this.contentService.update(id, dto);
	}

	@Delete(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی محتوا (فقط مدیر)' })
	deactivate(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.contentService.deactivate(id);
	}
}
