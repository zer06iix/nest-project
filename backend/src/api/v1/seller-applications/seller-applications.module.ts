import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SellerApplicationsService } from './seller-applications.service';
import { SellerApplicationsController } from './seller-applications.controller';
import { SellerApplication } from './entities/seller-application.entity';
import { Seller } from '../sellers/entities/seller.entity';
import { Store } from '../stores/entities/store.entity';
import { UsersModule } from '../users/users.module';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';

@Module({
	imports: [TypeOrmModule.forFeature([SellerApplication, Seller, Store]), UsersModule],
	controllers: [SellerApplicationsController],
	providers: [SellerApplicationsService, JwtAccessGuard, AccessControlGuard],
})
export class SellerApplicationsModule {}
