import { NestMiddleware, Injectable } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
	use(req: Request, res: Response, next: NextFunction) {
		const now = new Date();
		console.log(
			`[${now.toLocaleString('sv-SE', { timeZone: 'Asia/Tehran' })}] ${req.method} ${req.originalUrl} from ${req.ip} - Host: ${req.hostname}`,
		);
		next();
	}
}
