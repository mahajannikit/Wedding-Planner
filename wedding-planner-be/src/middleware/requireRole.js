import { UNAUTHORIZED } from "../utils/responseHelper";
import { USER_TYPE } from "../lib/auth.constant";

export function requireRole(...allowedTypes) {
  return (req, res, next) => {
    const type = req.user?.userType;
    if (!type || !allowedTypes.includes(type)) {
      return UNAUTHORIZED(
        res,
        null,
        "You do not have permission to perform this action."
      );
    }
    return next();
  };
}

export const requireAdmin = requireRole(USER_TYPE.ADMIN);
export const requireVendor = requireRole(USER_TYPE.VENDOR);
export const requireCustomer = requireRole(USER_TYPE.CUSTOMER);
