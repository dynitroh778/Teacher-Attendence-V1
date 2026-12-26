/**
 * ශ්‍රී ඥානෝදය දහම් පාසල — Authentication & Role Helper
 */
const AUTH_KEY = 'sgnanodaya_auth_v1';

window.DEMO_USERS = [
  { username: 'principal', password: '1234', name: 'ප්‍රධානාචාර්යතුමා', role: 'principal', roleLabel: 'ප්‍රධානාචාර්ය (Principal)', avatar: 'ප්‍ර' },
  { username: 'vp', password: '1234', name: 'උප ප්‍රධානාචාර්යතුමා', role: 'vp', roleLabel: 'උප ප්‍රධාන (Vice Principal)', avatar: 'උප' },
  { username: 'sectionhead', password: '1234', name: 'අංශ ප්‍රධාන ගුරුතුමා', role: 'sectionhead', roleLabel: 'අංශ ප්‍රධාන (Section Head)', avatar: 'අං' },
  { username: 'teacher', password: '1234', name: 'කමලා පෙරේරා', role: 'teacher', roleLabel: 'ගුරුවරිය (Teacher)', avatar: 'ගු', teacherId: 'T-001' }
];

window.Auth = {
  getUser() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  },
  login(username, password) {
    const u = String(username || '').trim().toLowerCase();
    const found = window.DEMO_USERS.find(x => x.username === u && x.password === password);
    if (found) {
      try { localStorage.setItem(AUTH_KEY, JSON.stringify(found)); } catch (e) {}
      return found;
    }
    return null;
  },
  logout() {
    try { localStorage.removeItem(AUTH_KEY); } catch (e) {}
    window.location.href = 'index.html';
  },
  requireAuth() {
    const user = this.getUser();
    if (!user) {
      window.location.href = 'index.html';
      return null;
    }
    return user;
  }
};
