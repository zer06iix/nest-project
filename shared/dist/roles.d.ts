export declare enum Role {
    OWNER = "owner",
    USER = "user",
    ADMIN = "admin",
    SELLER = "seller",
    SUPPORT = "support",
    CATALOG_MANAGER = "catalog_manager"
}
export declare const ROLES: Role[];
export declare const STAFF_ROLES: Role[];
export declare const ROLE_LABELS: Record<Role, string>;
export declare function isRole(value: unknown): value is Role;
export declare function parseRole(value: unknown, fallback?: Role): Role;
export declare function isStaffRole(role: unknown): boolean;
export declare function isAdminConsoleRole(role: unknown): boolean;
export declare function hasRole(role: unknown, required: Role | Role[]): boolean;
//# sourceMappingURL=roles.d.ts.map