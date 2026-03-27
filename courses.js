// ========== COURSE LIBRARY JS ==========

// ========== COURSE DATA ==========
const allCourses = [
    {
        id: 1,
        title: 'Data Structures & Algorithms',
        description: 'Master arrays, linked lists, trees, graphs, and dynamic programming with 200+ practice problems and real interview questions.',
        image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&q=80',
        stream: 'CSE',
        level: 'Beginner',
        duration: 40,
        rating: 4.9,
        students: 12400,
        badge: 'Bestseller',
        trending: true,
        topics: ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues', 'Trees & Graphs', 'Dynamic Programming', 'Sorting & Searching'],
        skills: ['Problem Solving', 'Algorithm Design', 'Time Complexity', 'Code Optimization'],
    },
    {
        id: 2,
        title: 'Machine Learning A-Z',
        description: 'From linear regression to neural networks — build 15+ real-world ML projects with Python, scikit-learn, and TensorFlow.',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&q=80',
        stream: 'AI/DS',
        level: 'Intermediate',
        duration: 55,
        rating: 4.8,
        students: 9800,
        badge: null,
        trending: true,
        topics: ['Linear Regression', 'Classification', 'Clustering', 'Neural Networks', 'Model Evaluation', 'Feature Engineering'],
        skills: ['Machine Learning', 'Python', 'Data Analysis', 'Model Building'],
    },
    {
        id: 3,
        title: 'Full Stack Web Development',
        description: 'Build production-ready web applications with React, Node.js, and MongoDB from scratch. Includes 10 real projects.',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80',
        stream: 'CSE',
        level: 'Beginner',
        duration: 60,
        rating: 4.9,
        students: 15200,
        badge: 'Bestseller',
        trending: true,
        topics: ['HTML/CSS/JS', 'React.js', 'Node.js & Express', 'MongoDB', 'REST APIs', 'Deployment'],
        skills: ['Frontend Development', 'Backend Development', 'Database Design', 'API Development'],
    },
    {
        id: 4,
        title: 'Placement Prep Masterclass',
        description: 'Aptitude, reasoning, group discussions, and HR interview mastery. Complete placement preparation in one course.',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80',
        stream: 'CSE',
        level: 'Beginner',
        duration: 30,
        rating: 4.7,
        students: 8600,
        badge: null,
        trending: false,
        topics: ['Aptitude & Reasoning', 'Group Discussion', 'Technical Interview', 'HR Interview', 'Resume Building', 'Mock Tests'],
        skills: ['Communication', 'Problem Solving', 'Interview Skills', 'Resume Writing'],
    },
    {
        id: 5,
        title: 'Digital Electronics Fundamentals',
        description: 'Learn digital logic design, combinational and sequential circuits, and FPGA basics for electronics engineers.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
        stream: 'ECE',
        level: 'Beginner',
        duration: 35,
        rating: 4.6,
        students: 5400,
        badge: null,
        trending: false,
        topics: ['Number Systems', 'Boolean Algebra', 'Combinational Circuits', 'Sequential Circuits', 'Memory & FPGAs', 'Timing Analysis'],
        skills: ['Digital Logic', 'Circuit Design', 'FPGA Basics', 'Troubleshooting'],
    },
    {
        id: 6,
        title: 'Thermodynamics & Heat Transfer',
        description: 'Comprehensive course on laws of thermodynamics, heat transfer mechanisms, and engineering applications.',
        image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&q=80',
        stream: 'Mechanical',
        level: 'Intermediate',
        duration: 28,
        rating: 4.5,
        students: 4200,
        badge: null,
        trending: false,
        topics: ['Laws of Thermodynamics', 'Entropy & Enthalpy', 'Conduction', 'Convection', 'Radiation', 'Heat Exchangers'],
        skills: ['Thermal Analysis', 'Engineering Calculations', 'System Design'],
    },
    {
        id: 7,
        title: 'Structural Analysis',
        description: 'Master structural analysis methods including force method, displacement method, and matrix structural analysis.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80',
        stream: 'Civil',
        level: 'Intermediate',
        duration: 32,
        rating: 4.7,
        students: 3800,
        badge: null,
        trending: false,
        topics: ['Determinacy & Stability', 'Force Method', 'Displacement Method', 'Influence Lines', 'Matrix Methods', 'Structural Modeling'],
        skills: ['Structural Analysis', 'Load Calculation', 'Engineering Modeling'],
    },
    {
        id: 8,
        title: 'Deep Learning with Python',
        description: 'Build neural networks with TensorFlow and PyTorch. CNNs, RNNs, GANs, and Transformers with real-world projects.',
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&q=80',
        stream: 'AI/DS',
        level: 'Advanced',
        duration: 45,
        rating: 4.9,
        students: 7200,
        badge: null,
        trending: true,
        topics: ['Neural Network Basics', 'CNNs for Vision', 'RNNs & LSTMs', 'GANs', 'Transformers', 'Model Deployment'],
        skills: ['Deep Learning', 'TensorFlow', 'PyTorch', 'Computer Vision', 'NLP'],
    },
    {
        id: 9,
        title: 'Computer Networks',
        description: 'Understand networking fundamentals — OSI model, TCP/IP, routing, switching, and network security.',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80',
        stream: 'CSE',
        level: 'Intermediate',
        duration: 25,
        rating: 4.6,
        students: 6100,
        badge: null,
        trending: false,
        topics: ['OSI & TCP/IP Models', 'IP Addressing', 'Routing Protocols', 'Transport Layer', 'Application Layer', 'Network Security'],
        skills: ['Networking', 'Protocol Analysis', 'Security Basics'],
    },
    {
        id: 10,
        title: 'VLSI Design',
        description: 'Learn VLSI chip design from RTL to GDSII. Covers Verilog, synthesis, and physical design flow.',
        image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&q=80',
        stream: 'ECE',
        level: 'Advanced',
        duration: 38,
        rating: 4.5,
        students: 3200,
        badge: null,
        trending: false,
        topics: ['CMOS Fundamentals', 'Verilog HDL', 'Logic Synthesis', 'Floor Planning', 'Physical Design', 'Verification'],
        skills: ['VLSI Design', 'Verilog', 'Chip Architecture', 'EDA Tools'],
    },
    {
        id: 11,
        title: 'Fluid Mechanics',
        description: 'Study fluid statics, dynamics, Bernoulli\'s principle, viscous flow, and turbomachinery fundamentals.',
        image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=400&q=80',
        stream: 'Mechanical',
        level: 'Beginner',
        duration: 30,
        rating: 4.4,
        students: 3600,
        badge: null,
        trending: false,
        topics: ['Fluid Properties', 'Fluid Statics', 'Bernoulli\'s Theorem', 'Viscous Flow', 'Boundary Layer', 'Turbomachinery'],
        skills: ['Fluid Analysis', 'Engineering Math', 'System Modeling'],
    },
    {
        id: 12,
        title: 'Environmental Engineering',
        description: 'Water treatment, air pollution control, solid waste management, and environmental impact assessment.',
        image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=400&q=80',
        stream: 'Civil',
        level: 'Beginner',
        duration: 22,
        rating: 4.3,
        students: 2800,
        badge: null,
        trending: false,
        topics: ['Water Treatment', 'Air Pollution', 'Solid Waste', 'Noise Pollution', 'EIA', 'Green Building'],
        skills: ['Environmental Analysis', 'Sustainability', 'Compliance'],
    },
    {
        id: 13,
        title: 'Natural Language Processing',
        description: 'Text processing, sentiment analysis, language models, and building chatbots with modern NLP techniques.',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80',
        stream: 'AI/DS',
        level: 'Advanced',
        duration: 40,
        rating: 4.8,
        students: 5600,
        badge: 'New',
        trending: true,
        topics: ['Text Preprocessing', 'Word Embeddings', 'Sequence Models', 'Transformers & BERT', 'Sentiment Analysis', 'Chatbot Development'],
        skills: ['NLP', 'Text Mining', 'Language Models', 'Python'],
    },
    {
        id: 14,
        title: 'Operating Systems',
        description: 'Process management, memory management, file systems, and synchronization — essential for every CS engineer.',
        image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400&q=80',
        stream: 'CSE',
        level: 'Intermediate',
        duration: 35,
        rating: 4.7,
        students: 7800,
        badge: null,
        trending: false,
        topics: ['Process Management', 'Threads & Concurrency', 'Memory Management', 'File Systems', 'Deadlocks', 'I/O Management'],
        skills: ['OS Concepts', 'System Programming', 'Process Management'],
    },
    {
        id: 15,
        title: 'Embedded Systems',
        description: 'Microcontrollers, real-time OS, peripheral interfacing, and IoT with ARM and Arduino platforms.',
        image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=400&q=80',
        stream: 'ECE',
        level: 'Intermediate',
        duration: 28,
        rating: 4.6,
        students: 4100,
        badge: null,
        trending: false,
        topics: ['Microcontroller Architecture', 'GPIO & Peripherals', 'Interrupts & Timers', 'RTOS', 'Communication Protocols', 'IoT Projects'],
        skills: ['Embedded C', 'Microcontrollers', 'IoT', 'RTOS'],
    },
];

// ========== STATE ==========
let filteredCourses = [...allCourses];
let bookmarks = JSON.parse(localStorage.getItem('skillforge_bookmarks') || '[]');

// ========== DOM ELEMENTS ==========
const filterStream = document.getElementById('filterStream');
const filterLevel = document.getElementById('filterLevel');
const filterDuration = document.getElementById('filterDuration');
const filterSearchInput = document.getElementById('filterSearchInput');
const courseSearchBar = document.getElementById('courseSearchBar');
const filterClearBtn = document.getElementById('filterClearBtn');
const resultsCount = document.getElementById('resultsCount');
const allCoursesGrid = document.getElementById('allCoursesGrid');
const trendingGrid = document.getElementById('trendingGrid');
const trendingSection = document.getElementById('trendingSection');
const previewModalOverlay = document.getElementById('previewModalOverlay');
const previewCloseBtn = document.getElementById('previewCloseBtn');

// ========== SKELETON LOADERS ==========
function showSkeletons(container, count) {
    container.innerHTML = Array.from({ length: count }, () => `
        <div class="skeleton-card">
            <div class="skeleton-image skeleton"></div>
            <div class="skeleton-body">
                <div class="skeleton-line w-40 skeleton"></div>
                <div class="skeleton-line w-80 skeleton"></div>
                <div class="skeleton-line w-60 skeleton"></div>
                <div class="skeleton-line w-100 h-10 skeleton"></div>
                <div class="skeleton-line w-100 h-32 skeleton"></div>
            </div>
        </div>
    `).join('');
}

// ========== RENDER COURSE CARD ==========
function renderCourseCard(course) {
    const isBookmarked = bookmarks.includes(course.id);
    const badgeHTML = course.badge ? `<span class="lib-badge ${course.badge === 'Bestseller' ? 'bestseller' : 'new-badge'}">${course.badge}</span>` : '';
    const trendingBadge = course.trending ? '<span class="lib-badge trending-badge"><i class="fas fa-fire"></i> Trending</span>' : '';

    return `
        <div class="lib-course-card ${course.trending ? 'trending' : ''}" data-id="${course.id}">
            <div class="lib-card-image">
                <img src="${course.image}" alt="${course.title}" loading="lazy">
                <div class="lib-card-badges">
                    ${trendingBadge}
                    ${badgeHTML}
                </div>
                <button class="lib-card-bookmark ${isBookmarked ? 'bookmarked' : ''}" data-id="${course.id}" onclick="event.stopPropagation(); toggleBookmark(${course.id}, this)">
                    <i class="${isBookmarked ? 'fas' : 'far'} fa-bookmark"></i>
                </button>
                <div class="lib-card-overlay">
                    <button class="btn-preview" onclick="event.stopPropagation(); openPreview(${course.id})">Preview Course</button>
                </div>
            </div>
            <div class="lib-card-body">
                <span class="lib-card-stream">${course.stream}</span>
                <h4>${course.title}</h4>
                <p>${course.description}</p>
                <div class="lib-card-meta">
                    <span><i class="fas fa-clock"></i> ${course.duration} hrs</span>
                    <span><i class="fas fa-signal"></i> ${course.level}</span>
                    <span><i class="fas fa-star"></i> ${course.rating}</span>
                </div>
                <div class="lib-card-footer">
                    <span class="lib-card-students"><i class="fas fa-users"></i> ${(course.students / 1000).toFixed(1)}K students</span>
                    <button class="btn-start-course" onclick="event.stopPropagation(); openPreview(${course.id})">Start Course</button>
                </div>
            </div>
        </div>
    `;
}

// ========== RENDER COURSES ==========
function renderCourses() {
    // Show skeletons briefly
    showSkeletons(allCoursesGrid, 6);
    if (trendingGrid) showSkeletons(trendingGrid, 3);

    setTimeout(() => {
        // Trending
        const trending = filteredCourses.filter(c => c.trending);
        if (trendingGrid) {
            if (trending.length > 0 && !hasActiveFilters()) {
                trendingSection.style.display = 'block';
                trendingGrid.innerHTML = trending.slice(0, 3).map(renderCourseCard).join('');
            } else {
                trendingSection.style.display = 'none';
            }
        }

        // All courses
        if (filteredCourses.length > 0) {
            allCoursesGrid.innerHTML = filteredCourses.map(renderCourseCard).join('');
        } else {
            allCoursesGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>No courses found</h3>
                    <p>Try adjusting your filters or search query</p>
                </div>
            `;
        }

        // Update count
        if (resultsCount) {
            resultsCount.innerHTML = `Showing <strong>${filteredCourses.length}</strong> courses`;
        }
    }, 400);
}

// ========== FILTER LOGIC ==========
function hasActiveFilters() {
    return filterStream.value || filterLevel.value || filterDuration.value || filterSearchInput.value.trim();
}

function applyFilters() {
    const stream = filterStream.value;
    const level = filterLevel.value;
    const duration = filterDuration.value;
    const searchQuery = (filterSearchInput.value || '').trim().toLowerCase();

    filteredCourses = allCourses.filter(course => {
        if (stream && course.stream !== stream) return false;
        if (level && course.level !== level) return false;
        if (duration) {
            if (duration === 'short' && course.duration >= 25) return false;
            if (duration === 'medium' && (course.duration < 25 || course.duration > 45)) return false;
            if (duration === 'long' && course.duration <= 45) return false;
        }
        if (searchQuery) {
            const haystack = (course.title + ' ' + course.description + ' ' + course.stream + ' ' + course.level + ' ' + course.topics.join(' ')).toLowerCase();
            if (!haystack.includes(searchQuery)) return false;
        }
        return true;
    });

    renderCourses();
}

// Filter event listeners
[filterStream, filterLevel, filterDuration].forEach(el => {
    if (el) el.addEventListener('change', applyFilters);
});

if (filterSearchInput) {
    let searchTimeout;
    filterSearchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(applyFilters, 300);
    });
}

// Top search bar syncs with filter search
if (courseSearchBar) {
    courseSearchBar.addEventListener('input', () => {
        if (filterSearchInput) filterSearchInput.value = courseSearchBar.value;
        applyFilters();
    });
}

if (filterClearBtn) {
    filterClearBtn.addEventListener('click', () => {
        if (filterStream) filterStream.value = '';
        if (filterLevel) filterLevel.value = '';
        if (filterDuration) filterDuration.value = '';
        if (filterSearchInput) filterSearchInput.value = '';
        if (courseSearchBar) courseSearchBar.value = '';
        applyFilters();
    });
}

// ========== BOOKMARK ==========
function toggleBookmark(courseId, btn) {
    const idx = bookmarks.indexOf(courseId);
    if (idx > -1) {
        bookmarks.splice(idx, 1);
        btn.classList.remove('bookmarked');
        btn.querySelector('i').classList.replace('fas', 'far');
    } else {
        bookmarks.push(courseId);
        btn.classList.add('bookmarked');
        btn.querySelector('i').classList.replace('far', 'fas');
    }
    localStorage.setItem('skillforge_bookmarks', JSON.stringify(bookmarks));
}

// ========== PREVIEW MODAL ==========
function openPreview(courseId) {
    const course = allCourses.find(c => c.id === courseId);
    if (!course) return;

    document.getElementById('previewImage').src = course.image;
    document.getElementById('previewTitle').textContent = course.title;
    document.getElementById('previewDesc').textContent = course.description;

    // Meta
    document.getElementById('previewMeta').innerHTML = `
        <span><i class="fas fa-clock"></i> ${course.duration} hours</span>
        <span><i class="fas fa-signal"></i> ${course.level}</span>
        <span><i class="fas fa-star"></i> ${course.rating}</span>
        <span><i class="fas fa-users"></i> ${(course.students / 1000).toFixed(1)}K students</span>
    `;

    // Badges
    let badges = `<span class="lib-badge" style="background: var(--gradient)">${course.stream}</span>`;
    if (course.badge) {
        badges += `<span class="lib-badge ${course.badge === 'Bestseller' ? 'bestseller' : 'new-badge'}">${course.badge}</span>`;
    }
    document.getElementById('previewBadges').innerHTML = badges;

    // Topics
    document.getElementById('previewTopics').innerHTML = course.topics.map(t =>
        `<div class="preview-topic"><i class="fas fa-check-circle"></i> ${t}</div>`
    ).join('');

    // Skills
    document.getElementById('previewSkills').innerHTML = course.skills.map(s =>
        `<span class="preview-skill">${s}</span>`
    ).join('');

    // Bookmark button state
    const isBookmarked = bookmarks.includes(course.id);
    const bookmarkBtn = document.getElementById('previewBookmarkBtn');
    bookmarkBtn.innerHTML = `<i class="${isBookmarked ? 'fas' : 'far'} fa-bookmark"></i> ${isBookmarked ? 'Saved' : 'Save for Later'}`;
    bookmarkBtn.onclick = () => {
        const idx = bookmarks.indexOf(course.id);
        if (idx > -1) {
            bookmarks.splice(idx, 1);
            bookmarkBtn.innerHTML = '<i class="far fa-bookmark"></i> Save for Later';
        } else {
            bookmarks.push(course.id);
            bookmarkBtn.innerHTML = '<i class="fas fa-bookmark"></i> Saved';
        }
        localStorage.setItem('skillforge_bookmarks', JSON.stringify(bookmarks));
        renderCourses();
    };

    previewModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePreview() {
    previewModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (previewCloseBtn) {
    previewCloseBtn.addEventListener('click', closePreview);
}

if (previewModalOverlay) {
    previewModalOverlay.addEventListener('click', (e) => {
        if (e.target === previewModalOverlay) closePreview();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePreview();
});

// ========== AI RECOMMENDATION PERSONALIZATION ==========
function personalizeRecommendations() {
    const user = getUserData();
    const streamMap = {
        'Computer Science (CSE)': { stream: 'CSE', text: 'Based on your Computer Science stream, we suggest starting with DSA & Web Development' },
        'Electronics (ECE)': { stream: 'ECE', text: 'Based on your Electronics stream, we recommend Digital Electronics & Embedded Systems' },
        'Mechanical (ME)': { stream: 'Mechanical', text: 'Based on your Mechanical stream, start with Thermodynamics & Fluid Mechanics' },
        'Civil': { stream: 'Civil', text: 'Based on your Civil stream, we suggest Structural Analysis & Environmental Engineering' },
        'AI / Data Science': { stream: 'AI/DS', text: 'Based on your AI/DS stream, dive into Machine Learning & Deep Learning' },
    };

    const match = streamMap[user.stream];
    if (match) {
        const aiRecText = document.getElementById('aiRecText');
        if (aiRecText) aiRecText.textContent = match.text;

        // Auto-select stream filter
        // (optional: don't auto-filter to show all courses)
    }
}

personalizeRecommendations();

// ========== INITIAL RENDER ==========
renderCourses();