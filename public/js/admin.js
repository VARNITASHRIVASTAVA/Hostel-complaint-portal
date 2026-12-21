let staff = [], chart;
(async () => {
  if (!(await requireRole('admin'))) return;
  staff = await api('/api/admin/staff');
  const cats = await api('/api/categories');
  fCat.innerHTML += cats.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
  fStatus.onchange = fCat.onchange = load;
  load(); stats();
})();

async function stats() {
  const s = await api('/api/admin/stats');
  sTotal.textContent = s.total; sSub.textContent = s.submitted || 0;
  sProg.textContent = s.in_progress || 0; sRes.textContent = s.resolved || 0;
  if (chart) chart.destroy();
  chart = new Chart(document.getElementById('chart'), {
    type: 'bar',
    data: { labels: s.categories.map(c => c.name), datasets: [{ label: 'Complaints', data: s.categories.map(c => c.count), backgroundColor: '#2d6cdf' }] },
    options: { scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }
  });
}

async function load() {
  const q = new URLSearchParams({ status: fStatus.value, category: fCat.value });
  const list = await api('/api/admin/complaints?' + q);
  rows.innerHTML = list.map(c => `<tr>
    <td>${esc(c.complaint_code)}</td><td>${esc(c.student)}</td><td>${esc(c.room_no)}</td><td>${esc(c.title)}</td>
    <td>${esc(c.category)}</td><td>${c.priority}</td><td>${badge(c.status)}</td>
    <td><select onchange="assign(${c.id},this.value)"><option value="">${c.staff_name ? '' : 'Unassigned'}</option>
      ${staff.map(s => `<option value="${s.id}" ${s.id === c.assigned_staff_id ? 'selected' : ''}>${esc(s.name)} (${esc(s.department)})</option>`).join('')}</select></td>
    <td><select onchange="setStatus(${c.id},this.value)">
      ${['Submitted', 'In Progress', 'Resolved'].map(s => `<option ${s === c.status ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
  </tr>`).join('') || '<tr><td colspan="9">No complaints found</td></tr>';
}

async function assign(id, staff_id) {
  if (!staff_id) return;
  try { await api(`/api/admin/complaints/${id}/assign`, { method: 'PUT', body: { staff_id } }); show('msg', 'Staff assigned', true); load(); stats(); }
  catch (e) { show('msg', e.message); }
}
async function setStatus(id, status) {
  const remark = prompt('Remark for the student (optional):') || '';
  try { await api(`/api/admin/complaints/${id}/status`, { method: 'PUT', body: { status, remark } }); show('msg', 'Status updated', true); load(); stats(); }
  catch (e) { show('msg', e.message); }
}

async function loadStaff() {
  staff = await api('/api/admin/staff');
  staffRows.innerHTML = staff.map(s => `<tr><td>${esc(s.name)}</td><td>${esc(s.department)}</td><td>${esc(s.phone)}</td></tr>`).join('');
}
async function loadStudents() {
  const l = await api('/api/admin/students');
  stuRows.innerHTML = l.map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${esc(u.roll_no)}</td><td>${esc(u.room_no)}</td><td>${esc(u.hostel_block)}</td><td>${esc(u.phone)}</td></tr>`).join('') || '<tr><td colspan="6">No students yet</td></tr>';
}
staffForm.onsubmit = async e => {
  e.preventDefault();
  try {
    await api('/api/admin/staff', { method: 'POST', body: Object.fromEntries(new FormData(staffForm)) });
    staffForm.reset(); show('msg', 'Staff added', true); await loadStaff(); load();
  } catch (err) { show('msg', err.message); }
};
setTimeout(() => { loadStaff(); loadStudents(); }, 300);
