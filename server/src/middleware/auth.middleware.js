// Authentication middleware — verify JWT token
export const authenticate = (req, res, next) => {
  // TODO: implement JWT verification
  next();
};

// Authorization middleware — check user role
export const authorize = (...roles) => (req, res, next) => {
  // TODO: implement role-based access control
  next();
};
