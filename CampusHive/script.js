// ══════════════════════════════════════════
// DATA & STATE
// ══════════════════════════════════════════
let currentRole = 'admin';
let currentPage = 'dashboard';

const NAV = {
  admin: [
    { section: 'Overview' },
    { id: 'dashboard', icon: 'fa-home', label: 'Dashboard' },
    { section: 'Academic' },
    { id: 'attendance', icon: 'fa-calendar-check', label: 'Attendance' },
    { id: 'timetable', icon: 'fa-clock', label: 'Timetable' },
    { id: 'assignments', icon: 'fa-file-alt', label: 'Assignments' },
    { section: 'Management' },
    { id: 'students', icon: 'fa-users', label: 'Students' },
    { id: 'faculty', icon: 'fa-chalkboard-teacher', label: 'Faculty' },
    { section: 'Campus' },
    { id: 'notices', icon: 'fa-bullhorn', label: 'Notice Board', badge: 3 },
    { id: 'placement', icon: 'fa-briefcase', label: 'Placement Cell' },
    { id: 'lostandfound', icon: 'fa-search', label: 'Lost & Found' },
    { id: 'complaints', icon: 'fa-exclamation-circle', label: 'Complaints', badge: 2 },
  ],
  faculty: [
    { section: 'Overview' },
    { id: 'dashboard', icon: 'fa-home', label: 'Dashboard' },
    { section: 'Teaching' },
    { id: 'attendance', icon: 'fa-calendar-check', label: 'Mark Attendance' },
    { id: 'timetable', icon: 'fa-clock', label: 'My Timetable' },
    { id: 'assignments', icon: 'fa-file-alt', label: 'Assignments' },
    { section: 'Campus' },
    { id: 'notices', icon: 'fa-bullhorn', label: 'Notice Board', badge: 3 },
    { id: 'placement', icon: 'fa-briefcase', label: 'Placement Cell' },
    { id: 'complaints', icon: 'fa-exclamation-circle', label: 'Complaints' },
  ],
  student: [
    { section: 'Overview' },
    { id: 'dashboard', icon: 'fa-home', label: 'Dashboard' },
    { section: 'My Academics' },
    { id: 'attendance', icon: 'fa-calendar-check', label: 'My Attendance' },
    { id: 'timetable', icon: 'fa-clock', label: 'Timetable' },
    { id: 'assignments', icon: 'fa-file-alt', label: 'Assignments' },
    { id: 'grades', icon: 'fa-chart-bar', label: 'My Grades' },
    { section: 'Campus Life' },
    { id: 'notices', icon: 'fa-bullhorn', label: 'Notice Board', badge: 3 },
    { id: 'placement', icon: 'fa-briefcase', label: 'Placement Cell' },
    { id: 'lostandfound', icon: 'fa-search', label: 'Lost & Found' },
    { id: 'complaints', icon: 'fa-exclamation-circle', label: 'Complaints' },
  ]
};

const USERS = {
  admin: { name: 'Dr. Rajesh Kumar', role: 'Administrator', avatar: 'R' },
  faculty: { name: 'Prof. Ananya Singh', role: 'Faculty', avatar: 'A' },
  student: { name: 'Arjun Sharma', role: 'Student · CS-VI-A', avatar: 'A' }
};

const attendance_data = [
  { subject: 'Data Structures', held: 42, attended: 40, color: 'good' },
  { subject: 'Operating Systems', held: 38, attended: 34, color: 'good' },
  { subject: 'Database Management', held: 40, attended: 28, color: 'warn' },
  { subject: 'Computer Networks', held: 36, attended: 22, color: 'danger' },
  { subject: 'Software Engineering', held: 30, attended: 26, color: 'good' },
  { subject: 'Machine Learning', held: 32, attended: 30, color: 'good' },
];

const timetable = {
  times: ['9:00', '10:00', '11:00', '12:00', '1:00 PM', '2:00 PM', '3:00 PM'],
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  slots: [
    ['class-blue|DS|LH-101', 'class-green|OS|LH-102', 'class-orange|DBMS|LH-103', 'empty', 'class-purple|CN|LH-201'],
    ['class-green|OS|LH-102', 'class-blue|DS|LH-101', 'empty', 'class-cyan|SE|LH-301', 'class-orange|DBMS|LH-103'],
    ['class-orange|DBMS|LH-103', 'empty', 'class-red|ML|LH-401', 'class-blue|DS|LH-101', 'class-green|OS|LH-102'],
    ['empty', 'class-purple|CN|LH-201', 'class-blue|DS|LH-101', 'class-red|ML|LH-401', 'empty'],
    ['class-cyan|SE|LH-301', 'class-orange|DBMS|LH-103', 'class-green|OS|LH-102', 'empty', 'class-purple|CN|LH-201'],
    ['class-red|ML|LH-401', 'class-cyan|SE|LH-301', 'empty', 'class-green|OS|LH-102', 'class-blue|DS|LH-101'],
    ['class-purple|CN|LH-201', 'empty', 'class-cyan|SE|LH-301', 'class-orange|DBMS|LH-103', 'class-red|ML|LH-401'],
  ]
};

const assignments = [
  { title: 'Binary Search Tree Implementation', subject: 'Data Structures', due: '15 Apr 2025', status: 'pending', points: 20, icon: 'fa-code', color: 'blue' },
  { title: 'Process Scheduling Simulation', subject: 'Operating Systems', due: '12 Apr 2025', status: 'submitted', points: 15, icon: 'fa-microchip', color: 'green' },
  { title: 'ER Diagram for Library System', subject: 'DBMS', due: '18 Apr 2025', status: 'pending', points: 25, icon: 'fa-database', color: 'orange' },
  { title: 'TCP/IP Layer Analysis Report', subject: 'Computer Networks', due: '20 Apr 2025', status: 'graded', points: 30, icon: 'fa-network-wired', color: 'purple' },
  { title: 'Linear Regression from Scratch', subject: 'Machine Learning', due: '25 Apr 2025', status: 'pending', points: 35, icon: 'fa-brain', color: 'cyan' },
];

const notices = [
  { title: 'End Semester Examination Schedule Released', date: 'Apr 10, 2025', type: 'Exam', color: '#ef4444', text: 'The end semester examinations will commence from May 5, 2025. Students are advised to check the detailed schedule on the portal.' },
  { title: 'Technical Symposium – TechFest 2025', date: 'Apr 8, 2025', type: 'Event', color: '#10b981', text: 'Annual technical symposium scheduled for April 28–30. Register your teams for coding, design, and robotics events before April 20.' },
  { title: 'Holiday Notice – State Foundation Day', date: 'Apr 7, 2025', type: 'Holiday', color: '#6366f1', text: 'The college will remain closed on April 15, 2025 on account of State Foundation Day.' },
  { title: 'Internal Assessment Marks Upload Deadline', date: 'Apr 5, 2025', type: 'Academic', color: '#f59e0b', text: 'Faculty members are reminded to upload IA marks before April 12, 2025. Late submissions will not be accepted.' },
  { title: 'Campus Placement Drive – Infosys', date: 'Apr 3, 2025', type: 'Placement', color: '#0ea5e9', text: 'Infosys will conduct its campus placement drive on April 22. Eligible students (CGPA ≥ 7.0) must register by April 18.' },
];

const placements = [
  { company: 'Google', logo: '🔍', role: 'Software Engineer', package: '₹45 LPA', tags: ['CS', 'IS', 'MCA'], deadline: 'Apr 20', status: 'open', color: '#4285F4' },
  { company: 'Infosys', logo: '💼', role: 'Systems Engineer', package: '₹8.5 LPA', tags: ['All Branches'], deadline: 'Apr 22', status: 'open', color: '#007CC3' },
  { company: 'Wipro', logo: '🌐', role: 'Project Engineer', package: '₹7 LPA', tags: ['All Branches'], deadline: 'Apr 15', status: 'closing', color: '#341C6F' },
  { company: 'Microsoft', logo: '🪟', role: 'SDE Intern', package: '₹32 LPA', tags: ['CS', 'IS'], deadline: 'Apr 30', status: 'open', color: '#00A4EF' },
  { company: 'Amazon', logo: '📦', role: 'SDE-1', package: '₹38 LPA', tags: ['CS', 'IS', 'EC'], deadline: 'May 5', status: 'open', color: '#FF9900' },
  { company: 'TCS', logo: '🏢', role: 'IT Analyst', package: '₹7.5 LPA', tags: ['All Branches'], deadline: 'Apr 18', status: 'closing', color: '#002060' },
];

const lostandfound = [
  { emoji: '🎒', title: 'Blue Backpack', location: 'Library – 2nd Floor', date: 'Apr 10', type: 'lost' },
  { emoji: '📱', title: 'Samsung Galaxy S23', location: 'Canteen Area', date: 'Apr 9', type: 'found' },
  { emoji: '💳', title: 'ID Card (Riya Patel)', location: 'Admin Block', date: 'Apr 8', type: 'found' },
  { emoji: '🎧', title: 'Sony Headphones', location: 'Computer Lab', date: 'Apr 7', type: 'lost' },
  { emoji: '📚', title: 'OS Textbook (Galvin)', location: 'Reading Hall', date: 'Apr 6', type: 'lost' },
  { emoji: '🔑', title: 'Room Key Bunch', location: 'Gym', date: 'Apr 5', type: 'found' },
];

const complaints = [
  { title: 'Wi-Fi Connectivity Issue in Lab 3', category: 'Infrastructure', date: 'Apr 9, 2025', status: 'open', text: 'The Wi-Fi in Computer Lab 3 has been non-functional for the past 5 days, severely impacting practical sessions.' },
  { title: 'Canteen Food Quality Degradation', category: 'Facilities', date: 'Apr 7, 2025', status: 'in-progress', text: 'The quality and hygiene of food served in the main canteen has noticeably declined this semester.' },
  { title: 'Classroom Projector Not Working', category: 'Equipment', date: 'Apr 5, 2025', status: 'resolved', text: 'The projector in Room 204 has been malfunctioning for 2 weeks. Multiple faculty have faced disruptions.' },
  { title: 'Biometric Attendance System Error', category: 'Technical', date: 'Apr 3, 2025', status: 'open', text: 'The biometric machine at Gate 2 is marking some students absent even when they are present.' },
];

const students_data = [
  { name: 'Arjun Sharma', roll: 'CS21001', branch: 'CS', sem: 6, att: 85, status: 'Active' },
  { name: 'Priya Verma', roll: 'CS21002', branch: 'CS', sem: 6, att: 72, status: 'Active' },
  { name: 'Rahul Nair', roll: 'CS21003', branch: 'CS', sem: 6, att: 61, status: 'Warning' },
  { name: 'Sneha Gupta', roll: 'CS21004', branch: 'CS', sem: 6, att: 90, status: 'Active' },
  { name: 'Vivek Rao', roll: 'EC21001', branch: 'EC', sem: 6, att: 55, status: 'Detained' },
  { name: 'Kavya Menon', roll: 'IS21001', branch: 'IS', sem: 6, att: 88, status: 'Active' },
];

const faculty_data = [
  { name: 'Dr. Priya Mehta', dept: 'Computer Science', subjects: 'DS, Algorithms', classes: 4 },
  { name: 'Prof. Ramesh Iyer', dept: 'Electronics', subjects: 'Signals, VLSI', classes: 3 },
  { name: 'Dr. Anjali Sharma', dept: 'Computer Science', subjects: 'DBMS, CN', classes: 5 },
  { name: 'Prof. Suresh Nair', dept: 'Mathematics', subjects: 'Calculus, Stats', classes: 6 },
];

// ══════════════════════════════════════════
// ROLE SELECT
// ══════════════════════════════════════════
function selectRole(role, btn) {
  currentRole = role;
  document.querySelectorAll('.role-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

// ══════════════════════════════════════════
// LOGIN
// ══════════════════════════════════════════
function doLogin() {
  const em = document.getElementById('login-email').value;
  const pw = document.getElementById('login-password').value;
  if (!em || !pw) { showToast('Please enter email and password', 'error'); return; }

  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';

  const user = USERS[currentRole];
  document.getElementById('sidebar-user-name').textContent = user.name;
  document.getElementById('sidebar-user-role').textContent = user.role;
  document.getElementById('user-avatar-text').textContent = user.avatar;

  buildSidebar();
  navigateTo('dashboard');
  showToast(`Welcome back, ${user.name.split(' ')[0]}! 👋`, 'success');
}

function doLogout() {
  document.getElementById('app').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
}

// ══════════════════════════════════════════
// SIDEBAR
// ══════════════════════════════════════════
function buildSidebar() {
  const nav = NAV[currentRole];
  const container = document.getElementById('sidebar-nav');
  container.innerHTML = '';

  nav.forEach(item => {
    if (item.section) {
      const label = document.createElement('div');
      label.className = 'nav-section-label';
      label.textContent = item.section;
      container.appendChild(label);
      return;
    }

    const btn = document.createElement('button');
    btn.className = 'nav-item';
    btn.setAttribute('data-page', item.id);
    btn.innerHTML = `<i class="fas ${item.icon}"></i> ${item.label}${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}`;
    btn.onclick = () => navigateTo(item.id);
    container.appendChild(btn);
  });
}

function navigateTo(pageId) {
  currentPage = pageId;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.getAttribute('data-page') === pageId);
  });

  const titles = {
    dashboard: 'Dashboard', attendance: 'Attendance', timetable: 'Timetable',
    assignments: 'Assignments', notices: 'Notice Board', placement: 'Placement Cell',
    lostandfound: 'Lost & Found', complaints: 'Complaints', students: 'Students',
    faculty: 'Faculty', grades: 'My Grades'
  };
  document.getElementById('topbar-title').textContent = titles[pageId] || pageId;

  // Render page content
  const renderers = {
    dashboard: renderDashboard,
    attendance: renderAttendance,
    timetable: renderTimetable,
    assignments: renderAssignments,
    notices: renderNotices,
    placement: renderPlacement,
    lostandfound: renderLostFound,
    complaints: renderComplaints,
    students: renderStudents,
    faculty: renderFaculty,
  };
  if (renderers[pageId]) renderers[pageId]();

  closeSidebar();
}

// ══════════════════════════════════════════
// RENDERERS
// ══════════════════════════════════════════

function renderDashboard() {
  const c = document.getElementById('dash-content');
  if (currentRole === 'admin') {
    c.innerHTML = `
      <div class="page-title">Dashboard</div>
      <div class="page-desc">Welcome back — here's what's happening at campus today.</div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon blue"><i class="fas fa-users"></i></div><div><div class="stat-num">1,248</div><div class="stat-label">Total Students</div><div class="stat-change up"><i class="fas fa-arrow-up"></i> 48 this sem</div></div></div>
        <div class="stat-card"><div class="stat-icon green"><i class="fas fa-chalkboard-teacher"></i></div><div><div class="stat-num">86</div><div class="stat-label">Faculty Members</div><div class="stat-change up"><i class="fas fa-arrow-up"></i> 4 new</div></div></div>
        <div class="stat-card"><div class="stat-icon orange"><i class="fas fa-calendar-check"></i></div><div><div class="stat-num">78.4%</div><div class="stat-label">Avg Attendance</div><div class="stat-change down"><i class="fas fa-arrow-down"></i> 2.1% this week</div></div></div>
        <div class="stat-card"><div class="stat-icon red"><i class="fas fa-exclamation-circle"></i></div><div><div class="stat-num">14</div><div class="stat-label">Open Complaints</div><div class="stat-change up"><i class="fas fa-arrow-up"></i> 3 new today</div></div></div>
      </div>
      <div class="grid-3-1">
        <div>
          <div class="card" style="margin-bottom:20px">
            <div class="section-header"><div class="card-title">Recent Students</div><button class="btn btn-outline btn-sm" onclick="navigateTo('students')">View All</button></div>
            <div class="table-wrap"><table>
              <thead><tr><th>Student</th><th>Branch</th><th>Attendance</th><th>Status</th></tr></thead>
              <tbody>
                ${students_data.slice(0,4).map(s => `<tr>
                  <td><b>${s.name}</b><br><span style="font-size:11px;color:var(--text-muted)">${s.roll}</span></td>
                  <td>${s.branch}</td>
                  <td><span style="font-weight:700;color:${s.att>=75?'var(--success)':s.att>=65?'var(--warning)':'var(--danger)'}">${s.att}%</span></td>
                  <td><span class="badge ${s.status==='Active'?'badge-green':s.status==='Warning'?'badge-yellow':'badge-red'}">${s.status}</span></td>
                </tr>`).join('')}
              </tbody>
            </table></div>
          </div>
          <div class="card">
            <div class="section-header"><div class="card-title">Upcoming Events</div><button class="btn btn-outline btn-sm" onclick="navigateTo('notices')">View All</button></div>
            ${[{t:'End Semester Exams',d:'May 5, 2025',c:'var(--danger)'},{t:'TechFest 2025',d:'Apr 28–30, 2025',c:'var(--success)'},{t:'Infosys Drive',d:'Apr 22, 2025',c:'var(--primary)'}].map(e=>`
            <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="width:10px;height:10px;border-radius:50%;background:${e.c};flex-shrink:0"></div>
              <div><div style="font-size:13px;font-weight:600">${e.t}</div><div style="font-size:12px;color:var(--text-muted)">${e.d}</div></div>
            </div>`).join('')}
          </div>
        </div>
        <div>
          <div class="card" style="margin-bottom:20px">
            <div class="card-title">Quick Stats</div>
            <div style="display:flex;flex-direction:column;gap:14px;margin-top:14px">
              ${[['Placement Rate','82%','green'],['Pass Rate','94%','blue'],['Avg CGPA','7.8','orange']].map(([l,v,c])=>`
              <div>
                <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                  <span style="font-size:13px;font-weight:600">${l}</span>
                  <span style="font-size:13px;font-weight:700;color:var(--${c==='green'?'success':c==='blue'?'primary':'warning'})">${v}</span>
                </div>
                <div style="height:6px;background:#e2e8f0;border-radius:10px;overflow:hidden">
                  <div style="height:100%;width:${v};background:var(--${c==='green'?'success':c==='blue'?'primary':'warning'});border-radius:10px"></div>
                </div>
              </div>`).join('')}
            </div>
          </div>
          <div class="card">
            <div class="card-title">Recent Complaints</div>
            <div style="margin-top:14px">
              ${complaints.slice(0,3).map(cp=>`
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="font-size:13px;font-weight:600">${cp.title.slice(0,36)}…</div>
                <div style="display:flex;align-items:center;gap:8px;margin-top:4px">
                  <span class="badge ${cp.status==='resolved'?'badge-green':cp.status==='in-progress'?'badge-yellow':'badge-red'}">${cp.status}</span>
                  <span style="font-size:11px;color:var(--text-muted)">${cp.date}</span>
                </div>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
  } else if (currentRole === 'student') {
    c.innerHTML = `
      <div class="page-title">My Dashboard</div>
      <div class="page-desc">Here's a snapshot of your academics this semester.</div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon blue"><i class="fas fa-percent"></i></div><div><div class="stat-num">80%</div><div class="stat-label">Overall Attendance</div></div></div>
        <div class="stat-card"><div class="stat-icon green"><i class="fas fa-chart-line"></i></div><div><div class="stat-num">8.4</div><div class="stat-label">Current CGPA</div></div></div>
        <div class="stat-card"><div class="stat-icon orange"><i class="fas fa-file-alt"></i></div><div><div class="stat-num">3</div><div class="stat-label">Pending Assignments</div></div></div>
        <div class="stat-card"><div class="stat-icon red"><i class="fas fa-calendar"></i></div><div><div class="stat-num">25</div><div class="stat-label">Days to Exam</div></div></div>
      </div>
      <div class="grid-2">
        <div class="card">
          <div class="section-header"><div class="card-title">Attendance Overview</div><button class="btn btn-outline btn-sm" onclick="navigateTo('attendance')">Details</button></div>
          ${attendance_data.slice(0,4).map(a=>{const pct=Math.round(a.attended/a.held*100);return`
          <div class="attendance-row">
            <div class="att-subject">${a.subject}</div>
            <div class="att-bar-wrap"><div class="att-bar ${a.color}" style="width:${pct}%"></div></div>
            <div class="att-pct" style="color:${pct>=75?'var(--success)':pct>=65?'var(--warning)':'var(--danger)'}">${pct}%</div>
          </div>`}).join('')}
        </div>
        <div class="card">
          <div class="section-header"><div class="card-title">Upcoming Assignments</div><button class="btn btn-outline btn-sm" onclick="navigateTo('assignments')">View All</button></div>
          ${assignments.filter(a=>a.status==='pending').slice(0,3).map(a=>`
          <div style="padding:12px 0;border-bottom:1px solid #f1f5f9">
            <div style="font-size:14px;font-weight:600">${a.title}</div>
            <div style="display:flex;justify-content:space-between;margin-top:4px">
              <span style="font-size:12px;color:var(--text-muted)">${a.subject}</span>
              <span style="font-size:12px;font-weight:600;color:var(--warning)"><i class="fas fa-clock"></i> Due ${a.due}</span>
            </div>
          </div>`).join('')}
        </div>
      </div>`;
  } else {
    c.innerHTML = `
      <div class="page-title">Faculty Dashboard</div>
      <div class="page-desc">Your teaching summary for this week.</div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon blue"><i class="fas fa-users"></i></div><div><div class="stat-num">186</div><div class="stat-label">My Students</div></div></div>
        <div class="stat-card"><div class="stat-icon green"><i class="fas fa-clock"></i></div><div><div class="stat-num">18</div><div class="stat-label">Classes This Week</div></div></div>
        <div class="stat-card"><div class="stat-icon orange"><i class="fas fa-file-alt"></i></div><div><div class="stat-num">42</div><div class="stat-label">Pending Reviews</div></div></div>
        <div class="stat-card"><div class="stat-icon red"><i class="fas fa-bell"></i></div><div><div class="stat-num">3</div><div class="stat-label">Notices Posted</div></div></div>
      </div>
      <div class="grid-2">
        <div class="card">
          <div class="card-title">Today's Classes</div>
          <div class="card-sub">Saturday, April 11 2025</div>
          ${[{sub:'Data Structures',time:'9:00–10:00',room:'LH-101',students:52},{sub:'Algorithms',time:'11:00–12:00',room:'LH-103',students:48},{sub:'DS Lab',time:'2:00–4:00',room:'CL-02',students:26}].map(cl=>`
          <div style="display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #f1f5f9;align-items:center">
            <div style="width:48px;height:48px;border-radius:10px;background:rgba(26,86,219,0.1);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">📚</div>
            <div style="flex:1">
              <div style="font-size:14px;font-weight:700">${cl.sub}</div>
              <div style="font-size:12px;color:var(--text-muted)">${cl.time} · ${cl.room} · ${cl.students} students</div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="showToast('Attendance marked!')">Mark</button>
          </div>`).join('')}
        </div>
        <div class="card">
          <div class="card-title">Assignment Submissions</div>
          <div class="card-sub">Pending review</div>
          ${assignments.slice(0,4).map(a=>`
          <div style="padding:12px 0;border-bottom:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-size:13px;font-weight:600">${a.title.slice(0,30)}…</div>
              <div style="font-size:12px;color:var(--text-muted)">${a.subject}</div>
            </div>
            <button class="btn btn-outline btn-sm" onclick="showToast('Opening review…')">Review</button>
          </div>`).join('')}
        </div>
      </div>`;
  }
}

function renderAttendance() {
  const list = document.getElementById('attendance-list');
  list.innerHTML = attendance_data.map(a => {
    const pct = Math.round(a.attended / a.held * 100);
    return `<div class="attendance-row">
      <div style="flex:1">
        <div class="att-subject">${a.subject}</div>
        <div class="att-stats">${a.attended}/${a.held} classes</div>
      </div>
      <div class="att-bar-wrap"><div class="att-bar ${a.color}" style="width:${pct}%"></div></div>
      <div class="att-pct" style="color:${pct>=75?'var(--success)':pct>=65?'var(--warning)':'var(--danger)'}">${pct}%</div>
    </div>`;
  }).join('');
}

function renderTimetable() {
  const grid = document.getElementById('timetable-grid');
  let html = '<div class="tt-header"></div>';
  timetable.days.forEach(d => html += `<div class="tt-header">${d}</div>`);

  timetable.times.forEach((time, ti) => {
    html += `<div class="tt-time">${time}</div>`;
    timetable.days.forEach((_, di) => {
      const slot = timetable.slots[ti][di];
      if (slot === 'empty') {
        html += '<div class="tt-cell empty"></div>';
      } else {
        const [cls, subj, room] = slot.split('|');
        html += `<div class="tt-cell ${cls}"><div class="tt-subject">${subj}</div><div class="tt-room">${room}</div></div>`;
      }
    });
  });

  grid.innerHTML = html;
}

function renderAssignments() {
  const list = document.getElementById('assignments-list');
  const colors = { blue:'rgba(26,86,219,0.1)', green:'rgba(16,185,129,0.1)', orange:'rgba(245,158,11,0.1)', purple:'rgba(139,92,246,0.1)', cyan:'rgba(14,165,233,0.1)' };
  const textColors = { blue:'var(--primary)', green:'var(--success)', orange:'var(--warning)', purple:'#8b5cf6', cyan:'var(--accent)' };

  list.innerHTML = assignments.map(a => `
    <div class="assignment-card">
      <div class="assign-icon" style="background:${colors[a.color]};color:${textColors[a.color]}"><i class="fas ${a.icon}"></i></div>
      <div style="flex:1">
        <div class="assign-title">${a.title}</div>
        <div class="assign-meta">
          <span><i class="fas fa-book" style="margin-right:4px"></i>${a.subject}</span>
          <span><i class="fas fa-star" style="margin-right:4px"></i>${a.points} pts</span>
        </div>
        <div class="assign-due" style="margin-top:6px"><i class="fas fa-clock"></i> Due: ${a.due}</div>
      </div>
      <div class="assign-actions">
        <span class="badge ${a.status==='submitted'?'badge-green':a.status==='graded'?'badge-blue':'badge-yellow'}">${a.status}</span>
        ${a.status==='pending'?`<button class="btn btn-primary btn-sm" onclick="openUploadModal()"><i class="fas fa-upload"></i> Submit</button>`:''}
      </div>
    </div>`).join('');
}

function renderNotices() {
  const list = document.getElementById('notices-list');
  list.innerHTML = notices.map(n => `
    <div class="card" style="margin-bottom:16px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px">
        <div style="display:flex;align-items:flex-start;gap:12px">
          <div class="notice-dot" style="background:${n.color};width:12px;height:12px;flex-shrink:0;margin-top:4px"></div>
          <div>
            <div class="notice-title">${n.title}</div>
            <div style="display:flex;gap:10px;margin-top:4px">
              <span class="badge badge-grey">${n.type}</span>
              <span style="font-size:12px;color:var(--text-muted)">${n.date}</span>
            </div>
            <div class="notice-text">${n.text}</div>
          </div>
        </div>
        <button class="btn btn-outline btn-sm" style="flex-shrink:0" onclick="showToast('Notice saved!')"><i class="fas fa-bookmark"></i></button>
      </div>
    </div>`).join('');
}

function renderPlacement() {
  const grid = document.getElementById('placement-grid');
  grid.innerHTML = placements.map(p => `
    <div class="placement-card">
      <div class="company-logo" style="background:${p.color}18;font-size:24px">${p.logo}</div>
      <div class="company-name">${p.company}</div>
      <div class="company-role">${p.role}</div>
      <div class="company-package">${p.package}</div>
      <div class="company-tags">
        ${p.tags.map(t=>`<span class="company-tag">${t}</span>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <span style="font-size:12px;color:var(--text-muted)"><i class="fas fa-calendar" style="margin-right:4px"></i>Closes ${p.deadline}</span>
        <span class="badge ${p.status==='open'?'badge-green':'badge-yellow'}">${p.status}</span>
      </div>
      <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="showToast('Applied to ${p.company}! 🎉', 'success')">Apply Now</button>
    </div>`).join('');
}

function renderLostFound() {
  const grid = document.getElementById('lf-grid');
  grid.innerHTML = lostandfound.map(item => `
    <div class="lf-card">
      <div class="lf-img">${item.emoji}</div>
      <span class="badge ${item.type==='lost'?'badge-red':'badge-green'}" style="margin-bottom:8px">${item.type.toUpperCase()}</span>
      <div class="lf-title">${item.title}</div>
      <div class="lf-loc"><i class="fas fa-map-marker-alt" style="margin-right:4px"></i>${item.location}</div>
      <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px"><i class="fas fa-calendar" style="margin-right:4px"></i>${item.date}</div>
      <button class="btn btn-outline" style="width:100%;justify-content:center" onclick="showToast('Contact request sent!', 'success')">
        ${item.type==='lost'?'I Found This':'Claim Item'}
      </button>
    </div>`).join('');
}

function renderComplaints() {
  const list = document.getElementById('complaints-list');
  list.innerHTML = complaints.map(cp => `
    <div class="complaint-item">
      <div class="complaint-header">
        <div class="complaint-title">${cp.title}</div>
        <span class="badge ${cp.status==='resolved'?'badge-green':cp.status==='in-progress'?'badge-yellow':'badge-red'}">${cp.status}</span>
      </div>
      <div style="display:flex;gap:10px">
        <span class="badge badge-grey">${cp.category}</span>
        <span style="font-size:12px;color:var(--text-muted)">${cp.date}</span>
      </div>
      <div class="complaint-text">${cp.text}</div>
      <div style="margin-top:12px;display:flex;gap:8px">
        <button class="btn btn-outline btn-sm" onclick="showToast('Complaint details opened')"><i class="fas fa-eye"></i> View</button>
        ${cp.status !== 'resolved' ? `<button class="btn btn-primary btn-sm" onclick="showToast('Status updated!', 'success')"><i class="fas fa-check"></i> Resolve</button>` : ''}
      </div>
    </div>`).join('');
}

function renderStudents() {
  const tbody = document.getElementById('students-table');
  tbody.innerHTML = students_data.map(s => `
    <tr>
      <td><b>${s.name}</b></td>
      <td><span style="font-family:'JetBrains Mono',monospace;font-size:12px">${s.roll}</span></td>
      <td>${s.branch}</td>
      <td>${s.sem}</td>
      <td><span style="font-weight:700;color:${s.att>=75?'var(--success)':s.att>=65?'var(--warning)':'var(--danger)'}">${s.att}%</span></td>
      <td><span class="badge ${s.status==='Active'?'badge-green':s.status==='Warning'?'badge-yellow':'badge-red'}">${s.status}</span></td>
      <td><button class="btn btn-outline btn-sm" onclick="showToast('Opening ${s.name} profile')">View</button></td>
    </tr>`).join('');
}

function renderFaculty() {
  const tbody = document.getElementById('faculty-table');
  tbody.innerHTML = faculty_data.map(f => `
    <tr>
      <td><b>${f.name}</b></td>
      <td>${f.dept}</td>
      <td>${f.subjects}</td>
      <td>${f.classes}</td>
      <td><span class="badge badge-green">Active</span></td>
      <td><button class="btn btn-outline btn-sm" onclick="showToast('Opening ${f.name} profile')">View</button></td>
    </tr>`).join('');
}

// ══════════════════════════════════════════
// MODALS
// ══════════════════════════════════════════
function openModal(title, bodyHTML) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHTML;
  document.getElementById('modal-backdrop').classList.add('active');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('active');
}

function openUploadModal() {
  openModal('Upload Assignment', `
    <div class="form-group-light">
      <label class="form-label-light">Subject</label>
      <select class="form-input-light">
        <option>Data Structures</option>
        <option>Operating Systems</option>
        <option>DBMS</option>
        <option>Computer Networks</option>
        <option>Machine Learning</option>
      </select>
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Title</label>
      <input class="form-input-light" type="text" placeholder="Assignment title…">
    </div>
    <div class="upload-zone" onclick="showToast('File picker opened')">
      <div class="upload-icon"><i class="fas fa-cloud-upload-alt"></i></div>
      <div class="upload-title">Drop your file here</div>
      <div class="upload-sub">PDF, DOCX, ZIP · Max 25MB</div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px">
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="closeModal();showToast('Assignment submitted!','success')"><i class="fas fa-paper-plane"></i> Submit</button>
    </div>`);
}

function openComplaintModal() {
  openModal('New Complaint', `
    <div class="form-group-light">
      <label class="form-label-light">Category</label>
      <select class="form-input-light">
        <option>Infrastructure</option>
        <option>Facilities</option>
        <option>Equipment</option>
        <option>Technical</option>
        <option>Academic</option>
        <option>Other</option>
      </select>
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Subject</label>
      <input class="form-input-light" type="text" placeholder="Brief title of the issue…">
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Description</label>
      <textarea class="form-input-light" placeholder="Describe the issue in detail…"></textarea>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px">
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="closeModal();showToast('Complaint submitted!','success')"><i class="fas fa-paper-plane"></i> Submit</button>
    </div>`);
}

function openPostNoticeModal() {
  openModal('Post Notice', `
    <div class="form-group-light">
      <label class="form-label-light">Category</label>
      <select class="form-input-light">
        <option>Academic</option>
        <option>Exam</option>
        <option>Event</option>
        <option>Holiday</option>
        <option>Placement</option>
        <option>Sports</option>
      </select>
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Title</label>
      <input class="form-input-light" type="text" placeholder="Notice title…">
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Content</label>
      <textarea class="form-input-light" placeholder="Write the notice content…"></textarea>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px">
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="closeModal();showToast('Notice posted!','success')"><i class="fas fa-bullhorn"></i> Post</button>
    </div>`);
}

function openMarkAttendance() {
  openModal('Mark Attendance', `
    <div class="form-group-light">
      <label class="form-label-light">Subject</label>
      <select class="form-input-light">
        <option>Data Structures</option>
        <option>Operating Systems</option>
        <option>DBMS</option>
      </select>
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Date</label>
      <input class="form-input-light" type="date" value="2025-04-11">
    </div>
    <div style="margin:16px 0">
      ${['Arjun Sharma','Priya Verma','Rahul Nair','Sneha Gupta'].map(name=>`
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #f1f5f9">
        <span style="font-size:14px;font-weight:600">${name}</span>
        <div style="display:flex;gap:8px">
          <button class="btn btn-outline btn-sm" style="color:var(--success)" onclick="this.style.background='rgba(16,185,129,0.1)';showToast('${name} marked Present')">P</button>
          <button class="btn btn-outline btn-sm" style="color:var(--danger)" onclick="this.style.background='rgba(239,68,68,0.1)';showToast('${name} marked Absent')">A</button>
        </div>
      </div>`).join('')}
    </div>
    <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="closeModal();showToast('Attendance saved!','success')"><i class="fas fa-save"></i> Save Attendance</button>`);
}

function openLostReport() {
  openModal('Report Lost/Found Item', `
    <div class="form-group-light">
      <label class="form-label-light">Type</label>
      <div style="display:flex;gap:8px">
        <button class="btn btn-outline" style="flex:1;justify-content:center;color:var(--danger)" onclick="this.style.background='rgba(239,68,68,0.1)'">Lost Item</button>
        <button class="btn btn-outline" style="flex:1;justify-content:center;color:var(--success)" onclick="this.style.background='rgba(16,185,129,0.1)'">Found Item</button>
      </div>
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Item Name</label>
      <input class="form-input-light" type="text" placeholder="What did you lose/find?">
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Location</label>
      <input class="form-input-light" type="text" placeholder="Where was it lost/found?">
    </div>
    <div class="form-group-light">
      <label class="form-label-light">Description</label>
      <textarea class="form-input-light" placeholder="Describe the item (colour, brand, features…)"></textarea>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px">
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="closeModal();showToast('Item reported!','success')"><i class="fas fa-paper-plane"></i> Submit</button>
    </div>`);
}

// ══════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════
let toastTimer;
function showToast(msg, type='') {
  const t = document.getElementById('toast');
  const icons = { success:'✅', error:'❌', '':'ℹ️' };
  t.innerHTML = `${icons[type]||'ℹ️'} ${msg}`;
  t.className = `toast ${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ══════════════════════════════════════════
// SIDEBAR MOBILE
// ══════════════════════════════════════════
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('active');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}