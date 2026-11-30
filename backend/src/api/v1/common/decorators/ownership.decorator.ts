import { SetMetadata } from '@nestjs/common';
import { Request } from 'express';
import { Permission } from '../enums/permission.enum';

export const OWNERSHIP_KEY = 'ownership';

export interface OwnershipConfig {
  /** Type of resource for ownership check */
  resourceType:
    | 'self'
    | 'user'
    | 'address'
    | 'ticket'
    | 'cart'
    | 'order'
    | 'review'
    | 'seller_application'
    | 'custom';
  /** Parameter name in route params (e.g., 'id', 'userId') */
  paramName?: string;
  /** Field name in request body */
  bodyField?: string;
  /** Query parameter name */
  queryParam?: string;
  /** Custom extractor function */
  extractor?: (request: Request) => string | undefined;
  /** Permissions that override ownership check (admin permissions) */
  adminOverridePermissions?: Permission[];
}

/**
 * Decorator to specify ownership requirements for an endpoint
 * @param config Ownership configuration
 *
 * @example
 * ```typescript
 * // Check if user owns the address by ID in params
 * @RequireOwnership({
 *   resourceType: 'address',
 *   paramName: 'id',
 *   adminOverridePermissions: [Permission.ADDRESSES_READ],
 * })
 * ```
 *
 * @example
 * ```typescript
 * // For user's own profile (/users/me)
 * @RequireOwnership({ resourceType: 'self' })
 * ```
 */
export const RequireOwnership = (config: OwnershipConfig) =>
  SetMetadata(OWNERSHIP_KEY, config);