// import './instrument';
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { TransformInterceptor } from './api/v1/common/interceptors/response.interceptor';
import { AllExceptionsFilter } from './api/v1/common/filters/http-exception.filter';
import cookieParser from 'cookie-parser';
import express from 'express';
import { join } from 'node:path';
import { doubleCsrf } from 'csrf-csrf';

interface HotModule {
	hot?: {
		accept: () => void;
		dispose: (callback: () => Promise<void>) => void;
	};
}

declare const module: HotModule;

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const csrfSecret = process.env.CSRF_SECRET ?? process.env.JWT_SECRET;
	if (!csrfSecret) {
		throw new Error('CSRF_SECRET or JWT_SECRET must be configured');
	}
	const { doubleCsrfProtection } = doubleCsrf({
		getSecret: () => csrfSecret,
		getSessionIdentifier: (req) => req.ip ?? 'unknown',
		// Auth entry points (login, register, logout, refresh) cannot obtain a
		// CSRF token cookie before a session exists, so CSRF cannot function
		// there and would incorrectly reject legitimate requests. Skip it for
		// the auth controller while keeping protection for every other route.
		skipCsrfProtection: (req) => req.path.startsWith('/api/v1/auth'),
	});

	app.use(cookieParser());
	app.use(doubleCsrfProtection);
	app.use('/uploads', express.static(join(process.cwd(), 'uploads')));

	app.useSecurityHeaders();

	app.enableCors({
		origin: process.env.FRONTEND_URL ?? 'http://localhost:3001',
		credentials: true,
	});
	app.enableCsrfProtection({
		trustedOrigins: [process.env.FRONTEND_URL ?? 'http://localhost:3001'],
	});

	if (module.hot) {
		module.hot.accept();
		module.hot.dispose(() => app.close());
	}

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true,
		}),
	);
	app.useGlobalInterceptors(new TransformInterceptor(new Reflector()));
	app.useGlobalFilters(new AllExceptionsFilter());

	app.setGlobalPrefix('api');

	app.enableVersioning({
		type: VersioningType.URI,
		defaultVersion: process.env.API_VERSION || "1",
	});

	const config = new DocumentBuilder()
		.setTitle('فروشگاه api')
		.setDescription('برای کلاینت api مستندات و راهنمای مسیر های')
		.setVersion('1.0.0')
		.addBearerAuth(
			{
				type: 'http',
				scheme: 'bearer',
				bearerFormat: 'JWT',
				name: 'JWT',
				description: 'توکن دسترسی JWT را وارد کنید',
				in: 'header',
			},
			'jwt',
		)
		// .addApiKey(
		//     {
		//         type: 'apiKey',
		//         name: 'X-API-Key',
		//         in: 'header',
		//     },
		//     'api-key',
		// )
		.build();
	const documentFactory = () => SwaggerModule.createDocument(app, config);
	SwaggerModule.setup('api/v1/documents', app, documentFactory, {
		customSiteTitle: 'مستندات فروشگاه',
	});

	await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
