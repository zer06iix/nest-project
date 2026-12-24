import {
	Body,
	Controller,
	DefaultValuePipe,
	Get,
	HttpCode,
	HttpStatus,
	Param,
	ParseIntPipe,
	Patch,
	Post,
	Query,
	UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../common/types/authenticated-user';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { CreateTicketMessageDto } from './dto/create-ticket-message.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { TicketsService } from './tickets.service';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { TicketStatus } from './enums/ticket-status.enum';
import { RoleGuard } from '../common/guards/role.guard';

@ApiTags('تیکت‌ها')
@ApiBearerAuth('jwt')
@UseGuards(JwtAccessGuard, RoleGuard)
@Controller('tickets')
export class TicketsController {
	constructor(private readonly ticketService: TicketsService) {}

	@Post()
	@HttpCode(HttpStatus.CREATED)
	@ResponseMessage('تیکت با موفقیت ساخته شد')
	@ApiOperation({ summary: 'ساخت تیکت' })
	create(@Body() dto: CreateTicketDto, @CurrentUser() user: AuthenticatedUser) {
		return this.ticketService.create(dto, user.id);
	}

	@Get()
	@ResponseMessage('لیست تیکت ها با موفقیت دریافت شد')
	@ApiOperation({ summary: 'دریافت تیکت های کاربر یا همه تیکت ها برای مدیر' })
	@ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
	@ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
	@ApiQuery({ name: 'status', required: false, enum: TicketStatus })
	findAll(
		@CurrentUser() user: AuthenticatedUser,
		@Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
		@Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
		@Query('status') status?: TicketStatus,
	) {
		return this.ticketService.findAll(
			user.id,
			user.role,
			page,
			Math.min(limit, 100),
			status,
		);
	}

	@Get(':id')
	@ResponseMessage('تیکت با موفقیت پیدا شد')
	@ApiOperation({ summary: 'پیدا کردن یک تیکت' })
	findOne(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
		return this.ticketService.findOne(id, user.id, user.role);
	}

	@Patch(':id')
	@ResponseMessage('تیکت با موفقیت بروزرسانی شد')
	@ApiOperation({ summary: 'بروزرسانی تیکت؛ وضعیت و تخصیص برای مدیر' })
	update(
		@Param('id') id: string,
		@Body() dto: UpdateTicketDto,
		@CurrentUser() user: AuthenticatedUser,
	) {
		return this.ticketService.update(id, dto, user.id, user.role);
	}

	@Post(':id/messages')
	@HttpCode(HttpStatus.CREATED)
	@ResponseMessage('پیام با موفقیت ثبت شد')
	@ApiOperation({ summary: 'ارسال پیام در تیکت' })
	addMessage(
		@Param('id') id: string,
		@Body() dto: CreateTicketMessageDto,
		@CurrentUser() user: AuthenticatedUser,
	) {
		return this.ticketService.addMessage(id, user.id, user.role, dto.body);
	}
}
