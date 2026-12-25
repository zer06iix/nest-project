import { PartialType } from '@nestjs/mapped-types';
import { CreateSellerApplicationDto } from './create-seller-application.dto';

/** Applicant-editable fields only; review status is intentionally excluded. */
export class UpdateOwnSellerApplicationDto extends PartialType(
	CreateSellerApplicationDto,
) {}
