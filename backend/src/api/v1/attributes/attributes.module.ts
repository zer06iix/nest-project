import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttributesService } from './services/attributes.service';
import { AttributesController } from './controllers/attributes.controller';
import { Attribute } from './entities/attribute.entity';
import { AttributeOption } from './entities/attribute-option.entity';
import { UsersModule } from '../users/users.module';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';

@Module({
	imports: [TypeOrmModule.forFeature([Attribute, AttributeOption]), UsersModule],
	controllers: [AttributesController],
	providers: [AttributesService, JwtAccessGuard, AccessControlGuard],
})
export class AttributesModule {}
