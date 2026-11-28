import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OffersService } from './offers.service';
import { OffersController } from './offers.controller';
import { Offer } from './entities/offer.entity';
import { UsersModule } from '../users/users.module';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';

@Module({
	imports: [TypeOrmModule.forFeature([Offer]), UsersModule],
	controllers: [OffersController],
	providers: [OffersService, JwtAccessGuard, RoleGuard],
})
export class OffersModule {}
