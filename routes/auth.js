const router = require('express').Router(), bcrypt = require('bcryptjs'), db = require('../config/db');

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, roll_no, room_no, hostel_block, phone } = req.body;
    if (!name || !email || !password || !roll_no || !room_no) return res.status(400).json({ error: 'Fill all required fields' });
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Invalid email' });
    if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
    const [dup] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (dup.length) return res.status(409).json({ error: 'Email already registered' });
    const hash = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (name,email,password_hash,role,roll_no,room_no,hostel_block,phone) VALUES (?,?,?,?,?,?,?,?)',
      [name, email, hash, 'student', roll_no, room_no, hostel_block || null, phone || null]);
    res.json({ message: 'Registered. You can log in now.' });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Server error' }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email || '']);
    if (!rows.length || !(await bcrypt.compare(password || '', rows[0].password_hash)))
      return res.status(401).json({ error: 'Wrong email or password' });
    const u = rows[0];
    if (role && u.role !== role)
      return res.status(403).json({ error: role === 'admin' ? 'This account is not an admin' : 'Admins must use the Admin Login tab' });
    req.session.user = { id: u.id, name: u.name, role: u.role };
    res.json(req.session.user);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Server error' }); }
});

router.post('/logout', (req, res) => req.session.destroy(() => res.json({ message: 'Logged out' })));
router.get('/me', (req, res) => req.session.user ? res.json(req.session.user) : res.status(401).json({ error: 'Not logged in' }));

module.exports = router;
