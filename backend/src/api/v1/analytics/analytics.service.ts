import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AnalyticsService {
	constructor(private readonly dataSource: DataSource) {}

	async getOverview() {
		const sellersByStatus = await this.dataSource.query(
			'SELECT status, COUNT(*)::int AS count FROM sellers GROUP BY status',
		);
		const applicationsByStatus = await this.dataSource.query(
			'SELECT status, COUNT(*)::int AS count FROM seller_applications GROUP BY status',
		);
		const reviewsByStatus = await this.dataSource.query(
			'SELECT status, COUNT(*)::int AS count FROM reviews GROUP BY status',
		);
		const reviewsByRating = await this.dataSource.query(
			'SELECT rating, COUNT(*)::int AS count FROM reviews GROUP BY rating ORDER BY rating',
		);
		const activeOffers = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM offers WHERE is_active = true',
		);
		const activeContent = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM content_items WHERE is_active = true',
		);

		return {
			sellersByStatus,
			applicationsByStatus,
			reviewsByStatus,
			reviewsByRating,
			activeOffers: Number(activeOffers[0]?.count ?? 0),
			activeContent: Number(activeContent[0]?.count ?? 0),
		};
	}

	async getSellersGrowth() {
		return this.dataSource.query(
			'SELECT DATE(created_at) AS date, COUNT(*)::int AS count FROM sellers GROUP BY DATE(created_at) ORDER BY date',
		);
	}

	async getApplicationsGrowth() {
		return this.dataSource.query(
			'SELECT DATE(created_at) AS date, COUNT(*)::int AS count FROM seller_applications GROUP BY DATE(created_at) ORDER BY date',
		);
	}

	async getReviewsGrowth() {
		return this.dataSource.query(
			'SELECT DATE(created_at) AS date, COUNT(*)::int AS count FROM reviews GROUP BY DATE(created_at) ORDER BY date',
		);
	}
}
