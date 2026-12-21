require('dotenv').config();
const express = require('express'), session = require('express-session'), path = require('path');
const { authCheck } = require('./middleware/auth');
const app = express();

app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 8 * 3600 * 1000 }
}));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', authCheck, express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api', require('./routes/complaints'));

app.use((err, req, res, next) => {            // multer + unexpected errors
  console.error(err.message);
  res.status(400).json({ error: err.code === 'LIMIT_FILE_SIZE' ? 'Image must be under 2 MB' : err.message });
});

app.listen(process.env.PORT || 3000, () =>
  console.log(`Running at http://localhost:${process.env.PORT || 3000}`));
