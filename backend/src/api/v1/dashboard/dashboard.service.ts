import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DashboardService {
	constructor(private readonly dataSource: DataSource) {}

	async getStats() {
		const sellerCount = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM sellers',
		);
		const activeSellerCount = await this.dataSource.query(
			"SELECT COUNT(*)::int AS count FROM sellers WHERE status = 'active'",
		);
		const pendingApplicationCount = await this.dataSource.query(
			"SELECT COUNT(*)::int AS count FROM seller_applications WHERE status = 'pending'",
		);
		const offerCount = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM offers',
		);
		const activeOfferCount = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM offers WHERE is_active = true',
		);
		const contentCount = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM content_items',
		);
		const reviewCount = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM reviews',
		);
		const pendingReviewCount = await this.dataSource.query(
			"SELECT COUNT(*)::int AS count FROM reviews WHERE status = 'pending'",
		);
		const adminCount = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM admins',
		);
		const settingCount = await this.dataSource.query(
			'SELECT COUNT(*)::int AS count FROM settings',
		);

		return {
			sellers: Number(sellerCount[0]?.count ?? 0),
			activeSellers: Number(activeSellerCount[0]?.count ?? 0),
			pendingSellerApplications: Number(pendingApplicationCount[0]?.count ?? 0),
			offers: Number(offerCount[0]?.count ?? 0),
			activeOffers: Number(activeOfferCount[0]?.count ?? 0),
			contentItems: Number(contentCount[0]?.count ?? 0),
			reviews: Number(reviewCount[0]?.count ?? 0),
			pendingReviews: Number(pendingReviewCount[0]?.count ?? 0),
			admins: Number(adminCount[0]?.count ?? 0),
			settings: Number(settingCount[0]?.count ?? 0),
		};
	}
}
