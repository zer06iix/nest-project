import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SellersService } from './sellers.service';
import { SellersController } from './sellers.controller';
import { Seller } from './entities/seller.entity';
import { UsersModule } from '../users/users.module';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';

@Module({
	imports: [TypeOrmModule.forFeature([Seller]), UsersModule],
	controllers: [SellersController],
	providers: [SellersService, JwtAccessGuard, AccessControlGuard],
})
export class SellersModule {}
