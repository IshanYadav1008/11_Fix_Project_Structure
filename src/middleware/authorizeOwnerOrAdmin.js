const authorizeOwnerOrAdmin = (req, res, next) => {
    const userIdFromToken   = String(req.user.id);       // JWT se aata hai
    const userIdFromParams  = String(req.params.id);     // URL param se aata hai
  
    if (
      userIdFromToken !== userIdFromParams && 
      req.user.role   !== 'admin'
    ) {
      return res.status(403).json({ message: 'Access denied' });
    }
  
    next();
  };
  
  module.exports = authorizeOwnerOrAdmin;
  