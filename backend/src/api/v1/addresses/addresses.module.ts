import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Address } from './entities/address.entity';
import { AddressesController } from './addresses.controller';
import { AddressesService } from './addresses.service';
import { UsersModule } from '../users/users.module';
import { User } from '../users/entities/user.entity';
import { AccessControlGuard } from '../common/guards/access-control.guard';

@Module({
	imports: [TypeOrmModule.forFeature([User, Address]), UsersModule],
	controllers: [AddressesController, AccessControlGuard],
	providers: [AddressesService],
})
export class AddressesModule {}
