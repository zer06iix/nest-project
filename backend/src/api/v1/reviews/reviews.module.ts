import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
import { Review } from './entities/review.entity';
import { UsersModule } from '../users/users.module';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';

@Module({
	imports: [TypeOrmModule.forFeature([Review]), UsersModule],
	controllers: [ReviewsController],
	providers: [ReviewsService, JwtAccessGuard, RoleGuard],
})
export class ReviewsModule {}
