// Load logged-in user info into the dashboard UI
function loadUserInfo() {
    const userData = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const username = userData.username || 'User';
    const role = userData.role || 'client';
    const firstName = username.split(' ')[0];

    const sidebarUserH4 = document.querySelector('.sidebar-user h4');
    const sidebarUserP = document.querySelector('.sidebar-user p');
    if (sidebarUserH4) sidebarUserH4.textContent = username;
    if (sidebarUserP) {
        sidebarUserP.textContent = role === 'admin' ? 'Administrator' : 'Member';
    }

    const dashAvatarSpan = document.querySelector('.dash-avatar span');
    if (dashAvatarSpan) dashAvatarSpan.textContent = firstName;

    const dashSubtitle = document.querySelector('.dash-header-title p');
    if (dashSubtitle) {
        dashSubtitle.textContent = 'Welcome back, ' + firstName;
    }

    const welcomeBannerH2 = document.querySelector('.welcome-banner h2');
    if (welcomeBannerH2) {
        welcomeBannerH2.textContent = "Let's crush today's goals, " + firstName + "!";
    }

    // Find the registered user's email
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const foundUser = users.find(u => u.username === username);
    const userEmail = foundUser ? foundUser.email : '';

    // Load saved profile data
    const savedProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');

    // Populate profile page fields
    const profileName = document.querySelector('#page-profile .settings-grid input[type="text"]');
    const profileEmail = document.querySelector('#page-profile .settings-grid input[type="email"]');
    const profilePhone = document.querySelectorAll('#page-profile .settings-grid input[type="text"]');
    const profileDob = document.querySelector('#page-profile .settings-grid input[type="date"]');

    if (profileName) profileName.value = savedProfile.fullName || username;
    if (profileEmail) profileEmail.value = savedProfile.email || userEmail;

    if (profilePhone.length >= 2) {
        profilePhone[1].value = savedProfile.phone || '';
    }
    if (profileDob) profileDob.value = savedProfile.dob || '';

    // Populate goals section
    const goalSelect = document.querySelector('#page-profile .dash-select');
    const goalInputs = document.querySelectorAll('#page-profile .settings-section .settings-grid input');
    if (goalSelect && savedProfile.goalType) goalSelect.value = savedProfile.goalType;
    if (goalInputs.length >= 1) goalInputs[0].value = savedProfile.targetWeight || '';
    if (goalInputs.length >= 2) goalInputs[1].value = savedProfile.weeklyGoal || '';

    // Update profile avatar name
    const profileAvatarH4 = document.querySelector('.profile-avatar-section h4');
    if (profileAvatarH4) profileAvatarH4.textContent = savedProfile.fullName || username;
}

// Clear session on logout
document.querySelectorAll('.sidebar-footer a[href="login.html"]').forEach(function(link) {
    link.addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('userRole');
    });
});

// Redirect to login if no user session
(function() {
    var userData = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!userData || !userData.username) {
        window.location.href = 'login.html';
    }
})();

loadUserInfo();

// Sidebar toggle
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarClose = document.getElementById('sidebarClose');
const sidebar = document.getElementById('dashSidebar');

if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });
}

if (sidebarClose) {
    sidebarClose.addEventListener('click', () => {
        sidebar.classList.remove('open');
    });
}

// Close sidebar on link click (mobile)
document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('open');
        }
    });
});

// Page navigation
const sidebarLinks = document.querySelectorAll('.sidebar-link[data-page]');
const dashPages = document.querySelectorAll('.dash-page');
const dashHeaderTitle = document.querySelector('.dash-header-title');

function switchPage(pageId) {
    dashPages.forEach(p => p.classList.remove('active'));
    const target = document.getElementById(`page-${pageId}`);
    if (target) target.classList.add('active');

    sidebarLinks.forEach(l => l.classList.remove('active'));
    const activeLink = document.querySelector(`.sidebar-link[data-page="${pageId}"]`);
    if (activeLink) activeLink.classList.add('active');

    if (dashHeaderTitle) {
        const pageNames = {
            dashboard: 'Dashboard',
            members: 'Members',
            classes: 'Classes',
            trainers: 'Trainers',
            schedule: 'Schedule',
            payments: 'Payments',
            settings: 'Settings',
            workouts: 'Workouts',
            profile: 'Profile',
            exercises: 'Exercises'
        };
        const title = dashHeaderTitle.querySelector('h2');
        const subtitle = dashHeaderTitle.querySelector('p');
        if (title) title.textContent = pageNames[pageId] || 'Dashboard';
        if (subtitle) {
            const user = document.querySelector('.sidebar-user h4')?.textContent || 'User';
            subtitle.textContent = `Welcome back, ${user.split(' ')[0]}`;
        }
    }
}

sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        switchPage(page);
        window.location.hash = page;
    });
});

// Handle hash on load
const hash = window.location.hash.slice(1);
if (hash && document.getElementById(`page-${hash}`)) {
    switchPage(hash);
}

// Stats counter animation
function animateStatValue(el) {
    const text = el.textContent;
    const numMatch = text.match(/[\d,.]+/);
    if (!numMatch) return;
    const target = parseInt(numMatch[0].replace(/,/g, ''));
    const suffix = text.replace(numMatch[0], '');
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = current.toLocaleString() + suffix;
    }, 25);
}

const statValues = document.querySelectorAll('.stat-card .stat-value');
statValues.forEach(el => {
    const text = el.textContent;
    if (text.match(/[\d,.]+/)) {
        el.dataset.original = text;
        el.textContent = '0';
    }
});

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            statValues.forEach(el => {
                if (el.dataset.original) {
                    const orig = el.dataset.original;
                    const numMatch = orig.match(/[\d,.]+/);
                    if (numMatch) {
                        const target = parseInt(numMatch[0].replace(/,/g, ''));
                        const suffix = orig.replace(numMatch[0], '');
                        let current = 0;
                        const increment = Math.ceil(target / 50);
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                current = target;
                                clearInterval(timer);
                            }
                            el.textContent = current.toLocaleString() + suffix;
                        }, 30);
                    }
                }
            });
            statsObserver.disconnect();
        }
    });
}, { threshold: 0.3 });

const statsGrid = document.querySelector('.dash-stats');
if (statsGrid) statsObserver.observe(statsGrid);

// Save profile changes
const saveProfileBtn = document.querySelector('#page-profile .btn-primary');
if (saveProfileBtn) {
    saveProfileBtn.addEventListener('click', function() {
        const profileName = document.querySelector('#page-profile .settings-grid input[type="text"]');
        const profileEmail = document.querySelector('#page-profile .settings-grid input[type="email"]');
        const profileInputs = document.querySelectorAll('#page-profile .settings-grid input[type="text"]');
        const profileDob = document.querySelector('#page-profile .settings-grid input[type="date"]');
        const goalSelect = document.querySelector('#page-profile .dash-select');
        const goalInputs = document.querySelectorAll('#page-profile .settings-section .settings-grid input');

        const profileData = {
            fullName: profileName ? profileName.value : '',
            email: profileEmail ? profileEmail.value : '',
            phone: profileInputs.length >= 2 ? profileInputs[1].value : '',
            dob: profileDob ? profileDob.value : '',
            goalType: goalSelect ? goalSelect.value : '',
            targetWeight: goalInputs.length >= 1 ? goalInputs[0].value : '',
            weeklyGoal: goalInputs.length >= 2 ? goalInputs[1].value : ''
        };

        localStorage.setItem('userProfile', JSON.stringify(profileData));

        // Update sidebar and avatar with new name
        const newName = profileData.fullName;
        const sidebarUserH4 = document.querySelector('.sidebar-user h4');
        const dashAvatarSpan = document.querySelector('.dash-avatar span');
        const profileAvatarH4 = document.querySelector('.profile-avatar-section h4');
        const firstName = newName.split(' ')[0];

        if (sidebarUserH4) sidebarUserH4.textContent = newName;
        if (dashAvatarSpan) dashAvatarSpan.textContent = firstName;
        if (profileAvatarH4) profileAvatarH4.textContent = newName;

        // Also update currentUser username
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        currentUser.username = newName;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        // Update welcome messages
        const dashSubtitle = document.querySelector('.dash-header-title p');
        if (dashSubtitle) dashSubtitle.textContent = 'Welcome back, ' + firstName;
        const welcomeBannerH2 = document.querySelector('.welcome-banner h2');
        if (welcomeBannerH2) welcomeBannerH2.textContent = "Let's crush today's goals, " + firstName + "!";

        // Show feedback
        const origText = saveProfileBtn.textContent;
        saveProfileBtn.textContent = 'Saved!';
        setTimeout(function() {
            saveProfileBtn.textContent = origText;
        }, 2000);
    });
}
