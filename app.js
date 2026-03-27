// ========== SHARED APP JS — Sidebar, Topbar, Dark Mode ==========

// ========== USER DATA ==========
function getUserData() {
    const raw = localStorage.getItem('skillforge_user');
    if (raw) {
        try { return JSON.parse(raw); } catch (e) { /* ignore */ }
    }
    return {
        name: 'Student',
        email: 'student@example.com',
        stream: 'Computer Science (CSE)',
        skillLevel: 'Intermediate',
    };
}

function getInitials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function getTimeGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    if (h < 21) return 'Good Evening';
    return 'Good Night';
}

// ========== SIDEBAR ==========
const sidebar = document.getElementById('sidebar');
const sidebarCollapseBtn = document.getElementById('sidebarCollapseBtn');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

// Restore sidebar state
if (localStorage.getItem('skillforge_sidebar_collapsed') === 'true' && window.innerWidth > 1024) {
    sidebar.classList.add('collapsed');
}

if (sidebarCollapseBtn) {
    sidebarCollapseBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        localStorage.setItem('skillforge_sidebar_collapsed', sidebar.classList.contains('collapsed'));
    });
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('mobile-open');
        sidebarOverlay.classList.toggle('active');
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
        sidebarOverlay.classList.remove('active');
    });
}

// ========== DARK MODE ==========
const darkModeToggle = document.getElementById('darkModeToggle');

function applyDarkMode(enabled) {
    document.body.classList.toggle('dark-mode', enabled);
    if (darkModeToggle) {
        const icon = darkModeToggle.querySelector('i');
        const text = darkModeToggle.querySelector('span');
        if (enabled) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            if (text) text.textContent = 'Light Mode';
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            if (text) text.textContent = 'Dark Mode';
        }
    }
}

if (localStorage.getItem('skillforge_dark_mode') === 'true') {
    applyDarkMode(true);
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark-mode');
        applyDarkMode(isDark);
        localStorage.setItem('skillforge_dark_mode', isDark);
    });
}

// ========== NOTIFICATION DROPDOWN ==========
const notificationBtn = document.getElementById('notificationBtn');
const notificationDropdown = document.getElementById('notificationDropdown');

if (notificationBtn) {
    notificationBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notificationDropdown.classList.toggle('active');
        profileDropdown && profileDropdown.classList.remove('active');
    });
}

// Populate notifications
const notificationList = document.getElementById('notificationList');
if (notificationList) {
    const notifications = [
        { icon: 'fa-graduation-cap', color: 'blue', title: 'New Course Available', text: 'Advanced Machine Learning is now live!', time: '2h ago', unread: true },
        { icon: 'fa-briefcase', color: 'green', title: 'TCS Hiring Drive', text: 'Apply before Dec 30 — All streams eligible', time: '5h ago', unread: true },
        { icon: 'fa-fire', color: 'orange', title: '7-Day Streak! 🎉', text: 'You\'re on fire! Keep the momentum going', time: '1d ago', unread: true },
        { icon: 'fa-check-circle', color: 'green', title: 'Quiz Completed', text: 'Arrays Quiz — Score: 92%', time: '2d ago', unread: false },
        { icon: 'fa-bell', color: 'purple', title: 'Reminder', text: 'Binary Trees quiz due tomorrow', time: '2d ago', unread: false },
    ];

    notificationList.innerHTML = notifications.map(n => `
        <div class="notification-item ${n.unread ? 'unread' : ''}">
            <div class="notification-icon ${n.color}">
                <i class="fas ${n.icon}"></i>
            </div>
            <div class="notification-text">
                <h5>${n.title}</h5>
                <p>${n.time}</p>
            </div>
            ${n.unread ? '<div class="unread-dot"></div>' : ''}
        </div>
    `).join('');
}

// ========== PROFILE DROPDOWN ==========
const profileBtn = document.getElementById('profileBtn');
const profileDropdown = document.getElementById('profileDropdown');

if (profileBtn) {
    profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle('active');
        notificationDropdown && notificationDropdown.classList.remove('active');
    });
}

// Close dropdowns on outside click
document.addEventListener('click', () => {
    if (notificationDropdown) notificationDropdown.classList.remove('active');
    if (profileDropdown) profileDropdown.classList.remove('active');
});

// Prevent dropdown close on inner click
[notificationDropdown, profileDropdown].forEach(dd => {
    if (dd) dd.addEventListener('click', e => e.stopPropagation());
});

// ========== POPULATE USER DATA ==========
function populateUserData() {
    const user = getUserData();
    const firstName = user.name.split(' ')[0];
    const initials = getInitials(user.name);
    const streamShort = user.stream ? user.stream.replace(/\(.*\)/, '').trim() : 'Engineering';

    // Topbar profile
    const profileName = document.getElementById('profileName');
    const profileRole = document.getElementById('profileRole');
    const profileAvatar = document.getElementById('profileAvatar');
    const profileAvatarLg = document.getElementById('profileAvatarLg');
    const profileDropdownName = document.getElementById('profileDropdownName');
    const profileDropdownEmail = document.getElementById('profileDropdownEmail');

    if (profileName) profileName.textContent = firstName;
    if (profileRole) profileRole.textContent = streamShort + ' Student';
    if (profileAvatar) profileAvatar.textContent = initials;
    if (profileAvatarLg) profileAvatarLg.textContent = initials;
    if (profileDropdownName) profileDropdownName.textContent = user.name;
    if (profileDropdownEmail) profileDropdownEmail.textContent = user.email;

    // Welcome greeting (dashboard page)
    const welcomeGreeting = document.getElementById('welcomeGreeting');
    const welcomeSubtext = document.getElementById('welcomeSubtext');

    if (welcomeGreeting) {
        welcomeGreeting.textContent = `${getTimeGreeting()}, ${firstName}! 👋`;
    }
    if (welcomeSubtext) {
        welcomeSubtext.textContent = `Continue your journey in ${streamShort}`;
    }
}

populateUserData();

// ========== LOGOUT ==========
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('skillforge_logged_in');
        window.location.href = 'login.html';
    });
}

// ========== RIPPLE EFFECT ==========
document.querySelectorAll('.quick-action-card, .btn-resume-course, .btn-start-sm, .btn-start-course, .btn-resume').forEach(el => {
    el.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(255,255,255,0.4);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            left: ${e.offsetX - 10}px;
            top: ${e.offsetY - 10}px;
        `;
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== WINDOW RESIZE HANDLER ==========
window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        sidebar.classList.remove('mobile-open');
        sidebarOverlay.classList.remove('active');
    }
});