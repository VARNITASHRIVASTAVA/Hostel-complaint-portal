const router = require('express').Router(), db = require('../config/db');
const { authCheck, adminCheck } = require('../middleware/auth');
router.use(authCheck, adminCheck);

router.get('/complaints', async (req, res) => {
  const { status, category } = req.query;
  let sql = `SELECT c.id,c.complaint_code,c.title,c.priority,c.status,c.created_at,c.assigned_staff_id,
             u.name AS student, u.room_no, cat.name AS category, s.name AS staff_name
             FROM complaints c JOIN users u ON u.id=c.user_id JOIN categories cat ON cat.id=c.category_id
             LEFT JOIN staff s ON s.id=c.assigned_staff_id WHERE 1=1`;
  const p = [];
  if (status) { sql += ' AND c.status=?'; p.push(status); }
  if (category) { sql += ' AND c.category_id=?'; p.push(category); }
  res.json((await db.query(sql + ' ORDER BY c.created_at DESC', p))[0]);
});

async function logChange(id, status, remark, adminId) {
  await db.query('INSERT INTO complaint_updates (complaint_id,status,remark,updated_by) VALUES (?,?,?,?)', [id, status, remark, adminId]);
  const [[c]] = await db.query('SELECT user_id,complaint_code FROM complaints WHERE id=?', [id]);
  await db.query('INSERT INTO notifications (user_id,complaint_id,message) VALUES (?,?,?)',
    [c.user_id, id, `${c.complaint_code}: ${remark}`]);
}

router.put('/complaints/:id/assign', async (req, res) => {
  const [[s]] = await db.query('SELECT name FROM staff WHERE id=?', [req.body.staff_id]);
  if (!s) return res.status(400).json({ error: 'Invalid staff' });
  await db.query(`UPDATE complaints SET assigned_staff_id=?, status=IF(status='Submitted','In Progress',status) WHERE id=?`,
    [req.body.staff_id, req.params.id]);
  await logChange(req.params.id, 'In Progress', `Assigned to ${s.name}`, req.session.user.id);
  res.json({ message: 'Assigned' });
});

router.put('/complaints/:id/status', async (req, res) => {
  const { status, remark } = req.body;
  if (!['Submitted', 'In Progress', 'Resolved'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
  await db.query('UPDATE complaints SET status=?, resolved_at=IF(?="Resolved",NOW(),NULL) WHERE id=?', [status, status, req.params.id]);
  await logChange(req.params.id, status, remark || `Status changed to ${status}`, req.session.user.id);
  res.json({ message: 'Updated' });
});

router.get('/stats', async (req, res) => {
  const [[t]] = await db.query(
    `SELECT COUNT(*) total, SUM(status='Submitted') submitted, SUM(status='In Progress') in_progress,
     SUM(status='Resolved') resolved FROM complaints`);
  const [cats] = await db.query(
    `SELECT cat.name, COUNT(c.id) count FROM categories cat LEFT JOIN complaints c ON c.category_id=cat.id GROUP BY cat.id`);
  res.json({ ...t, categories: cats });
});

router.get('/staff', async (req, res) => res.json((await db.query('SELECT * FROM staff'))[0]));
router.post('/staff', async (req, res) => {
  const { name, department, phone } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  await db.query('INSERT INTO staff (name,department,phone) VALUES (?,?,?)', [name, department || null, phone || null]);
  res.json({ message: 'Staff added' });
});
router.get('/students', async (req, res) =>
  res.json((await db.query("SELECT id,name,email,roll_no,room_no,hostel_block,phone FROM users WHERE role='student'"))[0]));

module.exports = router;
