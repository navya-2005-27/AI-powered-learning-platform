// ========== DASHBOARD PAGE JS ==========

// ========== RECOMMENDED COURSES DATA ==========
const recommendedCourses = [
    {
        id: 1,
        title: 'Data Structures & Algorithms',
        image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&q=80',
        level: 'Beginner',
        duration: '40 hrs',
        rating: 4.9,
    },
    {
        id: 2,
        title: 'Machine Learning A-Z',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&q=80',
        level: 'Intermediate',
        duration: '55 hrs',
        rating: 4.8,
    },
    {
        id: 3,
        title: 'Full Stack Web Development',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80',
        level: 'Beginner',
        duration: '60 hrs',
        rating: 4.9,
    },
    {
        id: 4,
        title: 'Deep Learning with Python',
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&q=80',
        level: 'Advanced',
        duration: '45 hrs',
        rating: 4.9,
    },
    {
        id: 5,
        title: 'Computer Networks',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80',
        level: 'Intermediate',
        duration: '25 hrs',
        rating: 4.6,
    },
    {
        id: 6,
        title: 'Operating Systems',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
        level: 'Intermediate',
        duration: '35 hrs',
        rating: 4.7,
    },
];

// ========== RENDER RECOMMENDED ==========
const recommendedScroll = document.getElementById('recommendedScroll');

if (recommendedScroll) {
    // Personalize based on user stream
    const user = getUserData();
    let courses = recommendedCourses;

    // Could filter by stream here
    recommendedScroll.innerHTML = courses.map(c => `
        <div class="rec-course-card" onclick="window.location.href='courses.html'">
            <div class="rec-course-img">
                <img src="${c.image}" alt="${c.title}" loading="lazy">
                <span class="rec-course-badge ${c.level.toLowerCase()}">${c.level}</span>
            </div>
            <div class="rec-course-body">
                <h4>${c.title}</h4>
                <div class="rec-course-meta">
                    <span><i class="fas fa-clock"></i> ${c.duration}</span>
                    <span><i class="fas fa-star"></i> ${c.rating}</span>
                </div>
                <button class="btn-start-sm" onclick="event.stopPropagation(); window.location.href='courses.html'">Start Course</button>
            </div>
        </div>
    `).join('');
}

// ========== ANIMATE PROGRESS BARS ==========
function animateProgressBars() {
    document.querySelectorAll('.continue-progress-fill').forEach(bar => {
        const target = bar.dataset.width;
        setTimeout(() => {
            bar.style.width = target + '%';
        }, 500);
    });
}

// ========== ANIMATE PROGRESS CIRCLES ==========
function animateProgressCircles() {
    document.querySelectorAll('.progress-circle-bar').forEach(circle => {
        const percent = parseInt(circle.dataset.percent);
        const circumference = 2 * Math.PI * 25; // r=25
        const offset = circumference - (percent / 100) * circumference;
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;
        setTimeout(() => {
            circle.style.strokeDashoffset = offset;
        }, 300);
    });
}

// ========== ANIMATE WEEKLY CHART ==========
function animateWeeklyChart() {
    document.querySelectorAll('.weekly-bar-fill').forEach(bar => {
        const height = bar.dataset.height;
        setTimeout(() => {
            bar.style.height = height + '%';
        }, 500);
    });
}

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const dashAnimObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('analytics-card')) {
                animateProgressCircles();
                animateWeeklyChart();
            }
            if (entry.target.classList.contains('continue-learning')) {
                animateProgressBars();
            }
            dashAnimObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

const analyticsCard = document.querySelector('.analytics-card');
const continueLearning = document.querySelector('.continue-learning');
if (analyticsCard) dashAnimObserver.observe(analyticsCard);
if (continueLearning) dashAnimObserver.observe(continueLearning);

// ========== AI SUGGESTION PERSONALIZATION ==========
function personalizeAISuggestion() {
    const user = getUserData();
    const suggestions = {
        'Computer Science (CSE)': 'Continue Data Structures & Algorithms',
        'Electronics (ECE)': 'Resume Digital Electronics Fundamentals',
        'Mechanical (ME)': 'Continue Thermodynamics & Heat Transfer',
        'Civil': 'Resume Structural Analysis Basics',
        'AI / Data Science': 'Continue Machine Learning A-Z',
    };
    const el = document.getElementById('aiSuggestionText');
    if (el && user.stream && suggestions[user.stream]) {
        el.textContent = suggestions[user.stream];
    }
}

personalizeAISuggestion();