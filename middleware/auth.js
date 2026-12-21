exports.authCheck = (req, res, next) =>
  req.session.user ? next() : res.status(401).json({ error: 'Please log in' });
exports.adminCheck = (req, res, next) =>
  req.session.user && req.session.user.role === 'admin'
    ? next() : res.status(403).json({ error: 'Admins only' });
