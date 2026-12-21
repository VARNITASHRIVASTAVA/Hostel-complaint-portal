const router = require('express').Router(), db = require('../config/db');
const { authCheck } = require('../middleware/auth'), upload = require('../middleware/upload');
router.use(authCheck);

router.get('/categories', async (req, res) => res.json((await db.query('SELECT * FROM categories'))[0]));

router.post('/complaints', upload.single('image'), async (req, res) => {
  try {
    const { category_id, title, description, priority } = req.body;
    if (!category_id || !title || !description) return res.status(400).json({ error: 'Category, title and description are required' });
    if (!['Low', 'Medium', 'High'].includes(priority)) return res.status(400).json({ error: 'Invalid priority' });
    const img = req.file ? '/uploads/' + req.file.filename : null;
    const [r] = await db.query(
      'INSERT INTO complaints (user_id,category_id,title,description,priority,image_path) VALUES (?,?,?,?,?,?)',
      [req.session.user.id, category_id, title.trim(), description.trim(), priority, img]);
    const code = `HC-${new Date().getFullYear()}-${String(r.insertId).padStart(4, '0')}`;
    await db.query('UPDATE complaints SET complaint_code=? WHERE id=?', [code, r.insertId]);
    await db.query('INSERT INTO complaint_updates (complaint_id,status,remark,updated_by) VALUES (?,?,?,?)',
      [r.insertId, 'Submitted', 'Complaint submitted', req.session.user.id]);
    res.json({ message: 'Complaint submitted', code });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Server error' }); }
});

router.get('/complaints/my', async (req, res) => {
  const [rows] = await db.query(
    `SELECT c.*, cat.name AS category FROM complaints c JOIN categories cat ON cat.id=c.category_id
     WHERE c.user_id=? ORDER BY c.created_at DESC`, [req.session.user.id]);
  res.json(rows);
});

router.get('/complaints/:id', async (req, res) => {
  const [rows] = await db.query(
    `SELECT c.*, cat.name AS category, s.name AS staff_name, s.department AS staff_dept
     FROM complaints c JOIN categories cat ON cat.id=c.category_id
     LEFT JOIN staff s ON s.id=c.assigned_staff_id WHERE c.id=?`, [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  if (rows[0].user_id !== req.session.user.id && req.session.user.role !== 'admin')
    return res.status(403).json({ error: 'Not your complaint' });
  const [timeline] = await db.query('SELECT status,remark,updated_at FROM complaint_updates WHERE complaint_id=? ORDER BY id', [req.params.id]);
  res.json({ ...rows[0], timeline });
});

router.get('/notifications', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM notifications WHERE user_id=? ORDER BY id DESC LIMIT 20', [req.session.user.id]);
  res.json(rows);
});
router.put('/notifications/read', async (req, res) => {
  await db.query('UPDATE notifications SET is_read=1 WHERE user_id=?', [req.session.user.id]);
  res.json({ message: 'ok' });
});

module.exports = router;
