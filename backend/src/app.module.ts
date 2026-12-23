import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
// import { SentryModule } from '@sentry/nestjs/setup'
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './api/v1/users/users.module';
import { AuthModule } from './api/v1/auth/auth.module';
import { AddressesModule } from 'api/v1/addresses/addresses.module';
import { TicketsModule } from 'api/v1/tickets/tickets.module';
// import { RedisModule } from './api/v1/redis/redis.module';
import { TokenBlacklistModule } from './api/v1/auth/blacklist/token-blacklist.module';
import { LoggerMiddleware } from './api/v1/common/middlewares/logger.middleware';
import { CategoriesModule } from './api/v1/categories/categories.module';
import { AttributesModule } from './api/v1/attributes/attributes.module';
import { ProductsModule } from './api/v1/products/products.module';
import { StoresModule } from './api/v1/stores/stores.module';
import { CartModule } from 'api/v1/cart/cart.module';
import { CheckoutModule } from 'api/v1/checkout/checkout.module';
import { SellersModule } from './api/v1/sellers/sellers.module';
import { AdminsModule } from './api/v1/admins/admins.module';
import { SellerApplicationsModule } from './api/v1/seller-applications/seller-applications.module';
import { OffersModule } from './api/v1/offers/offers.module';
import { ContentModule } from './api/v1/content/content.module';
import { ReviewsModule } from './api/v1/reviews/reviews.module';
import { SettingsModule } from './api/v1/settings/settings.module';
import { AuditLogsModule } from './api/v1/audit-logs/audit-logs.module';
import { DashboardModule } from './api/v1/dashboard/dashboard.module';
import { AnalyticsModule } from './api/v1/analytics/analytics.module';
import { UploadsModule } from 'api/v1/uploads/uploads.module';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
		}),

		ThrottlerModule.forRoot({
			throttlers: [
				{
					name: 'short',
					ttl: 1000,
					limit: 5
				},
				{
					name: 'default',
					ttl: 10000,
					limit: 20
				},
				{
					name: 'long',
					ttl: 60000,
					limit: 50
				},
			],
			errorMessage: 'به دلیل درخواست زیاد محدود شدید. کمی صبر کنید و دوباره تلاش کنید.',
		}),
		// SentryModule.forRoot(),

		TypeOrmModule.forRootAsync({
			imports: [ConfigModule],
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => ({
				type: 'postgres',
				host: configService.get<string>('DB_HOST'),
				port: configService.get<number>('DB_PORT'),
				username: configService.get<string>('DB_USERNAME'),
				password: configService.get<string>('DB_PASSWORD'),
				database: configService.get<string>('DB_DATABASE'),
				// autoLoadEntities: true,
				entities: [__dirname + '/**/*.entity{.ts,.js}'],
				// migrations: [__dirname + '/database/migrations/*{.ts,.js}'],
				// migrationsRun: true,
				synchronize: true,
			}),
		}),

		UsersModule,
		AuthModule,
		AddressesModule,
		TicketsModule,
		// RedisModule,
		TokenBlacklistModule,
		CategoriesModule,
		AttributesModule,
		ProductsModule,
		StoresModule,
		CartModule,
		CheckoutModule,
		SellersModule,
		AdminsModule,
		SellerApplicationsModule,
		OffersModule,
		ContentModule,
		ReviewsModule,
		SettingsModule,
		AuditLogsModule,
		DashboardModule,
		AnalyticsModule,
		UploadsModule,
	],
	providers: [
		{
			provide: APP_GUARD,
			useClass: ThrottlerGuard
		}
	]
})
export class AppModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(LoggerMiddleware).forRoutes({ path: '*', method: RequestMethod.ALL });
	}
}
