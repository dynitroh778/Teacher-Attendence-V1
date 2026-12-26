/**
 * ශ්‍රී ඥානෝදය දහම් පාසල — Data Layer (localStorage)
 * පසුව Firebase / Supabase / MySQL API එකකට සම්බන්ධ කර ගැනීමට මෙම ගොනුව පමණක් වෙනස් කරන්න.
 */
const STORAGE_KEY = 'sgnanodaya_db_v1';

const DEFAULT_DATA = {
  teachers: [
    { id: 'T-001', name: 'කමලා පෙරේරා', dob: '1986-04-12', appointmentDate: '2015-01-10', phone: '077-2345611', address: 'නො. 14, පන්සල පාර, මහරගම', section: 'ප්‍රාථමික අංශය' },
    { id: 'T-002', name: 'සුනිල් බණ්ඩාර', dob: '1981-09-25', appointmentDate: '2012-03-04', phone: '071-8894512', address: 'නො. 48, බොරැල්ල පාර, කොළඹ 08', section: 'කනිෂ්ඨ අංශය' },
    { id: 'T-003', name: 'නිමලා ජයසූරිය', dob: '1979-11-08', appointmentDate: '2010-02-15', phone: '076-4551290', address: 'නො. 22, විහාර මාවත, නුගේගොඩ', section: 'ජ්‍යෙෂ්ඨ අංශය' },
    { id: 'T-004', name: 'රුවන් සිල්වා', dob: '1992-07-19', appointmentDate: '2020-01-19', phone: '077-9901234', address: 'නො. 05, සිරිමාවෝ මාවත, කොළඹ 14', section: 'ප්‍රාථමික අංශය' },
    { id: 'T-005', name: 'අනුර කුමාරසිංහ', dob: '1984-02-28', appointmentDate: '2014-05-11', phone: '070-6677821', address: 'නො. 89, දෙහිවල පාර, මහරගම', section: 'ජ්‍යෙෂ්ඨ අංශය' },
    { id: 'T-006', name: 'සඳමාලි වික්‍රමසිංහ', dob: '1990-12-03', appointmentDate: '2018-06-03', phone: '078-3344560', address: 'නො. 31, නව පාර, රත්මලාන', section: 'කනිෂ්ඨ අංශය' }
  ],
  attendance: [
    { id: 'A1', teacherId: 'T-001', date: '2026-01-11', checkIn: '07:22', checkOut: '12:45' },
    { id: 'A2', teacherId: 'T-002', date: '2026-01-11', checkIn: '07:45', checkOut: '12:50' },
    { id: 'A3', teacherId: 'T-003', date: '2026-01-11', checkIn: '07:15', checkOut: '13:05' },
    { id: 'A4', teacherId: 'T-004', date: '2026-01-11', checkIn: '07:55', checkOut: '12:30' },
    { id: 'A5', teacherId: 'T-005', date: '2026-01-11', checkIn: '07:32', checkOut: '12:55' },
    { id: 'A6', teacherId: 'T-006', date: '2026-01-11', checkIn: '07:28', checkOut: '12:40' },
    { id: 'A7', teacherId: 'T-001', date: '2026-02-08', checkIn: '07:20', checkOut: '12:50' },
    { id: 'A8', teacherId: 'T-002', date: '2026-02-08', checkIn: '07:40', checkOut: '12:45' },
    { id: 'A9', teacherId: 'T-003', date: '2026-02-08', checkIn: '07:18', checkOut: '13:00' },
    { id: 'A10', teacherId: 'T-004', date: '2026-02-08', checkIn: '07:50', checkOut: '12:35' },
    { id: 'A11', teacherId: 'T-005', date: '2026-02-08', checkIn: '07:30', checkOut: '13:10' },
    { id: 'A12', teacherId: 'T-006', date: '2026-02-08', checkIn: '07:26', checkOut: '12:45' },
    { id: 'A13', teacherId: 'T-001', date: '2026-05-17', checkIn: '07:20', checkOut: '13:00' },
    { id: 'A14', teacherId: 'T-003', date: '2026-05-17', checkIn: '07:16', checkOut: '13:05' },
    { id: 'A15', teacherId: 'T-005', date: '2026-05-17', checkIn: '07:29', checkOut: '12:55' },
    { id: 'A16', teacherId: 'T-006', date: '2026-05-17', checkIn: '07:22', checkOut: '12:50' }
  ],
  leaves: [
    { id: 'L-101', teacherId: 'T-002', from: '2026-06-14', to: '2026-06-14', type: 'පෞද්ගලික නිවාඩු (Casual)', reason: 'පවුලේ ආගමික කටයුත්තක් සඳහා', status: 'pending_section', sectionNote: '', vpNote: '', principalNote: '', createdAt: '2026-06-10' },
    { id: 'L-102', teacherId: 'T-004', from: '2026-06-21', to: '2026-06-21', type: 'අසනීප නිවාඩු (Medical)', reason: 'වෛද්‍ය ප්‍රතිකාර ලබා ගැනීමට', status: 'pending_vp', sectionNote: 'නිර්දේශ කරමි (අංශ ප්‍රධාන)', vpNote: '', principalNote: '', createdAt: '2026-06-12' },
    { id: 'L-103', teacherId: 'T-005', from: '2026-07-05', to: '2026-07-05', type: 'විශේෂ නිවාඩු (Special)', reason: 'බාහිර විභාග රාජකාරියක්', status: 'pending_principal', sectionNote: 'නිර්දේශ කරමි', vpNote: 'අනුමතියට යොමු කරමි', principalNote: '', createdAt: '2026-06-18' },
    { id: 'L-104', teacherId: 'T-004', from: '2026-03-15', to: '2026-03-15', type: 'පෞද්ගලික නිවාඩු (Casual)', reason: 'පෞද්ගලික අවශ්‍යතාවක්', status: 'approved', sectionNote: 'නිර්දේශිතයි', vpNote: 'අනුමතයි', principalNote: 'අවසන් අනුමැතිය ලබා දෙන ලදී', createdAt: '2026-03-10' }
  ]
};

window.AppDB = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.teachers)) return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  },
  save(db) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch (e) {}
  },
  reset() {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_DATA));
    this.save(fresh);
    return fresh;
  },
  todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  },
  nowHHMM() {
    const d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  },
  timeToMins(t) {
    if (!t || !t.includes(':')) return null;
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  },
  minsToHM(total) {
    const h = Math.floor(total / 60);
    const m = Math.round(total % 60);
    return `${h}h ${String(m).padStart(2, '0')}m`;
  },
  fmtMinsAsTime(m) {
    if (m === null || isNaN(m)) return '—';
    return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.round(m % 60)).padStart(2, '0');
  },
  computeStats(db, yearStr) {
    return db.teachers.map(t => {
      const recs = db.attendance.filter(a => a.teacherId === t.id && a.date.startsWith(yearStr));
      let totalMins = 0, inSum = 0, inCount = 0, earliest = null;
      recs.forEach(r => {
        const im = this.timeToMins(r.checkIn);
        const om = this.timeToMins(r.checkOut);
        if (im !== null) {
          inSum += im; inCount++;
          if (earliest === null || im < earliest) earliest = im;
        }
        if (im !== null && om !== null && om > im) totalMins += (om - im);
      });
      const approvedLeaves = db.leaves.filter(l => l.teacherId === t.id && l.status === 'approved' && l.from.startsWith(yearStr)).length;
      return { teacher: t, days: recs.length, totalMins, avgInMins: inCount ? inSum / inCount : null, earliestMins: earliest, approvedLeaves };
    });
  },
  esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }
};
