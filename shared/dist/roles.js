"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROLE_LABELS = exports.STAFF_ROLES = exports.ROLES = exports.Role = void 0;
exports.isRole = isRole;
exports.parseRole = parseRole;
exports.isStaffRole = isStaffRole;
exports.isAdminConsoleRole = isAdminConsoleRole;
exports.hasRole = hasRole;
var Role;
(function (Role) {
    Role["OWNER"] = "owner";
    Role["USER"] = "user";
    Role["ADMIN"] = "admin";
    Role["SELLER"] = "seller";
    Role["SUPPORT"] = "support";
    Role["CATALOG_MANAGER"] = "catalog_manager";
})(Role || (exports.Role = Role = {}));
exports.ROLES = [
    Role.USER,
    Role.SELLER,
    Role.SUPPORT,
    Role.CATALOG_MANAGER,
    Role.ADMIN,
    Role.OWNER,
];
exports.STAFF_ROLES = [Role.ADMIN, Role.OWNER];
exports.ROLE_LABELS = {
    [Role.USER]: 'کاربر',
    [Role.ADMIN]: 'مدیر سیستم',
    [Role.OWNER]: 'مالک',
    [Role.SELLER]: 'فروشنده',
    [Role.SUPPORT]: 'پشتیبانی',
    [Role.CATALOG_MANAGER]: 'مدیر کاتالوگ',
};
function isRole(value) {
    return typeof value === 'string' && exports.ROLES.includes(value);
}
function parseRole(value, fallback = Role.USER) {
    return isRole(value) ? value : fallback;
}
function isStaffRole(role) {
    return isRole(role) && exports.STAFF_ROLES.includes(role);
}
function isAdminConsoleRole(role) {
    return (isStaffRole(role) || role === Role.SUPPORT || role === Role.CATALOG_MANAGER);
}
function hasRole(role, required) {
    if (!isRole(role))
        return false;
    const roles = Array.isArray(required) ? required : [required];
    return roles.some(item => (item === Role.ADMIN ? isStaffRole(role) : item === role));
}
//# sourceMappingURL=roles.js.map