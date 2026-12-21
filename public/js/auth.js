let loginRole = 'student';
const loginForm = document.getElementById('loginForm'), regForm = document.getElementById('regForm');
function pickRole(r) {
  loginRole = r;
  tabStudent.classList.toggle('active', r === 'student');
  tabAdmin.classList.toggle('active', r === 'admin');
  loginBtn.textContent = 'Login as ' + (r === 'admin' ? 'Admin' : 'Student');
  regLink.style.display = r === 'admin' ? 'none' : 'block';
  document.getElementById('msg').className = 'msg';
}
if (loginForm) {
  tabStudent.onclick = () => pickRole('student');
  tabAdmin.onclick = () => pickRole('admin');
  loginForm.onsubmit = async e => {
    e.preventDefault();
    try {
      const u = await api('/api/auth/login', { method: 'POST', body: { email: email.value, password: password.value, role: loginRole } });
      location = u.role === 'admin' ? '/admin.html' : '/student.html';
    } catch (err) { show('msg', err.message); }
  };
}
if (regForm) regForm.onsubmit = async e => {
  e.preventDefault();
  const body = Object.fromEntries(new FormData(regForm));
  if (body.password !== body.confirm) return show('msg', 'Passwords do not match');
  try {
    const r = await api('/api/auth/register', { method: 'POST', body });
    show('msg', r.message, true); regForm.reset();
    setTimeout(() => location = '/', 1500);
  } catch (err) { show('msg', err.message); }
};
