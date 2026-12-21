(async () => {
  if (!(await requireRole('student'))) return;
  const cats = await api('/api/categories');
  document.getElementById('cat').innerHTML = cats.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
  load(); loadNotes();
})();

async function load() {
  const list = await api('/api/complaints/my');
  const count = s => list.filter(c => c.status === s).length;
  sTotal.textContent = list.length; sSub.textContent = count('Submitted');
  sProg.textContent = count('In Progress'); sRes.textContent = count('Resolved');
  rows.innerHTML = list.map(c => `<tr><td>${esc(c.complaint_code)}</td><td>${esc(c.title)}</td><td>${esc(c.category)}</td>
    <td>${c.priority}</td><td>${badge(c.status)}</td><td>${fmt(c.created_at)}</td>
    <td><a onclick="view(${c.id})">Details</a></td></tr>`).join('') || '<tr><td colspan="7">No complaints yet</td></tr>';
}

cForm.onsubmit = async e => {
  e.preventDefault();
  try {
    const r = await api('/api/complaints', { method: 'POST', body: new FormData(cForm) });
    show('msg', `Submitted! Your complaint ID is ${r.code}`, true);
    cForm.reset(); load();
  } catch (err) { show('msg', err.message); }
};

async function view(id) {
  const c = await api('/api/complaints/' + id);
  detail.innerHTML = `<h3>${esc(c.complaint_code)} - ${esc(c.title)}</h3>
    <p>${badge(c.status)} &nbsp; ${esc(c.category)} | ${c.priority} priority</p>
    <p>${esc(c.description)}</p>
    <p><b>Assigned to:</b> ${c.staff_name ? esc(c.staff_name) + ' (' + esc(c.staff_dept) + ')' : 'Not yet assigned'}</p>
    ${c.image_path ? `<img src="${esc(c.image_path)}" style="max-width:100%">` : ''}
    <h4>Timeline</h4><ul class="timeline">${c.timeline.map(t => `<li>${badge(t.status)} ${esc(t.remark)} <small>${fmt(t.updated_at)}</small></li>`).join('')}</ul>
    <button class="primary" onclick="modal.style.display='none'">Close</button>`;
  modal.style.display = 'flex';
}
async function loadNotes() {
    const bell = document.getElementById('bell');
    const notes = document.getElementById('notes');
    const notesCard = document.getElementById('notesCard');

    try {
        const n = await api('/api/notifications', {
            cache: 'no-store'
        });

        console.log('Notifications received:', n);const n = await api('/api/notifications', {
    cache: 'no-store'
});

console.log('Notifications received:', n);

        const unread = n.filter(x => Number(x.is_read) === 0).length;

        bell.textContent = `♢ Notifications (${unread})`;

        notesCard.style.display = 'block';

        if (n.length === 0) {
            notes.innerHTML = '<p>No notifications yet.</p>';
            return;
        }

        notes.innerHTML = n.map(x => `
            <div class="note" style="
                padding: 15px;
                margin-bottom: 10px;
                background: #f5f0ff;
                border-left: 4px solid #7c3aed;
                border-radius: 8px;
                color: #333;
            ">
                ${Number(x.is_read) === 0 ? '<b>NEW</b><br>' : ''}
                ${esc(x.message)}
                <br>
                <small>${fmt(x.created_at)}</small>
            </div>
        `).join('');

    } catch (err) {
        console.error('Notification error:', err);

        if (notes) {
            notes.textContent = 'Unable to load notifications.';
        }
    }
}
async function markRead() {
  await api('/api/notifications/read', { method: 'PUT' });
  loadNotes();
}

// auto-refresh every 10 seconds
setInterval(() => { load().catch(() => {}); loadNotes().catch(() => {}); }, 10000);