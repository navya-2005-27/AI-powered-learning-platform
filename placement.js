// ========== PLACEMENT PAGE JS ==========

const API_BASE = window.location.origin;

// ========== USER DATA ==========
function getStreamCode() {
    const user = getUserData();
    const s = (user.stream || '').toLowerCase();
    if (s.includes('cse') || s.includes('computer')) return 'CSE';
    if (s.includes('ece') || s.includes('electron')) return 'ECE';
    if (s.includes('mech')) return 'Mechanical';
    if (s.includes('civil')) return 'Civil';
    if (s.includes('ai') || s.includes('data')) return 'AI-DS';
    return 'CSE';
}

const userStream = getStreamCode();

// ========== TAB SWITCHING ==========
const tabs = document.querySelectorAll('.placement-tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        tabContents.forEach(tc => tc.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('tab-' + target).classList.add('active');

        if (target === 'skillgap' && !skillGapLoaded) loadSkillGap();
        if (target === 'roadmap' && !roadmapLoaded) loadRoadmap();
    });
});

// ========== JOB LISTINGS ==========
const jobsGrid = document.getElementById('jobsGrid');
const filterStream = document.getElementById('filterStream');
const filterExperience = document.getElementById('filterExperience');
const filterLocation = document.getElementById('filterLocation');
const filterSearch = document.getElementById('filterSearch');
const clearJobFilters = document.getElementById('clearJobFilters');
const jobResultsCount = document.getElementById('jobResultsCount');
const totalJobsCount = document.getElementById('totalJobsCount');
const matchScoreEl = document.getElementById('matchScore');
let savedJobIds = [];

function showJobSkeletons() {
    jobsGrid.innerHTML = Array(4).fill('').map(() => `
        <div class="job-skeleton">
            <div class="sk-row">
                <div class="sk-circle skeleton"></div>
                <div class="sk-lines">
                    <div class="sk-line w70 skeleton"></div>
                    <div class="sk-line w50 h8 skeleton"></div>
                </div>
            </div>
            <div class="sk-line w100 skeleton" style="margin-bottom:10px"></div>
            <div class="sk-line w70 h8 skeleton" style="margin-bottom:10px"></div>
            <div class="sk-line w40 h8 skeleton" style="margin-bottom:16px"></div>
            <div class="sk-line w100 h-32 skeleton" style="height:36px"></div>
        </div>
    `).join('');
}

function getMatchClass(pct) {
    if (pct >= 70) return 'high';
    if (pct >= 40) return 'medium';
    return 'low';
}

function getTypeClass(type) {
    if (type === 'Full-time') return 'full-time';
    if (type === 'Internship') return 'internship';
    return 'contract';
}

function renderJobs(jobs) {
    if (jobs.length === 0) {
        jobsGrid.innerHTML = `
            <div class="jobs-empty">
                <i class="fas fa-search"></i>
                <h3>No jobs found</h3>
                <p>Try adjusting your filters</p>
            </div>
        `;
        return;
    }

    jobsGrid.innerHTML = jobs.map(job => `
        <div class="job-card">
            <div class="job-card-header">
                <div class="job-logo"><i class="${job.logo}"></i></div>
                <div class="job-header-info">
                    <h4>${job.role}</h4>
                    <span class="job-company">${job.company}</span>
                </div>
                <div class="job-match">
                    <span class="job-match-percent ${getMatchClass(job.matchPercent)}">${job.matchPercent}%</span>
                    <span class="job-match-label">Match</span>
                </div>
            </div>
            <div class="job-card-body">
                <p>${job.description}</p>
                <div class="job-meta">
                    <span class="job-meta-item salary"><i class="fas fa-indian-rupee-sign"></i>${job.salary}</span>
                    <span class="job-meta-item"><i class="fas fa-location-dot"></i>${job.location}</span>
                    <span class="job-meta-item"><i class="fas fa-user-tie"></i>${job.experience}</span>
                </div>
                <div class="job-skills">
                    ${job.skills.map(s => `<span class="job-skill-tag">${s}</span>`).join('')}
                </div>
            </div>
            <div class="job-card-footer">
                <span class="job-type-badge ${getTypeClass(job.type)}">${job.type}</span>
                <div class="job-actions">
                    <button class="btn-save-job ${savedJobIds.includes(job.id) ? 'saved' : ''}" data-id="${job.id}" title="Save job">
                        <i class="${savedJobIds.includes(job.id) ? 'fas' : 'far'} fa-bookmark"></i>
                    </button>
                    <button class="btn-apply-job" onclick="alert('Application submitted for ${job.role} at ${job.company}!')">Apply Now</button>
                </div>
            </div>
        </div>
    `).join('');

    // Bind save buttons
    document.querySelectorAll('.btn-save-job').forEach(btn => {
        btn.addEventListener('click', () => toggleSaveJob(parseInt(btn.dataset.id)));
    });
}

async function fetchJobs() {
    showJobSkeletons();
    const params = new URLSearchParams();
    params.set('userStream', userStream);
    if (filterStream.value) params.set('stream', filterStream.value);
    if (filterExperience.value) params.set('experience', filterExperience.value);
    if (filterLocation.value) params.set('location', filterLocation.value);
    if (filterSearch.value.trim()) params.set('search', filterSearch.value.trim());

    try {
        const res = await fetch(`${API_BASE}/api/jobs?${params}`);
        const data = await res.json();
        if (data.success) {
            totalJobsCount.textContent = data.total;
            jobResultsCount.innerHTML = `<strong>${data.total}</strong> jobs found`;
            const avgMatch = data.data.length > 0 ? Math.round(data.data.reduce((a, j) => a + j.matchPercent, 0) / data.data.length) : 0;
            matchScoreEl.textContent = avgMatch + '%';
            renderJobs(data.data);
        }
    } catch (err) {
        jobsGrid.innerHTML = `
            <div class="jobs-empty">
                <i class="fas fa-server"></i>
                <h3>Server not running</h3>
                <p>Start the server with: <code>node server.js</code></p>
            </div>
        `;
    }
}

async function fetchSavedJobs() {
    try {
        const res = await fetch(`${API_BASE}/api/jobs/saved?userId=default`);
        const data = await res.json();
        savedJobIds = data.savedIds || [];
    } catch (e) { /* server not running */ }
}

async function toggleSaveJob(jobId) {
    try {
        const res = await fetch(`${API_BASE}/api/jobs/save`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: 'default', jobId })
        });
        const data = await res.json();
        if (data.saved) {
            savedJobIds.push(jobId);
        } else {
            savedJobIds = savedJobIds.filter(id => id !== jobId);
        }
        fetchJobs();
    } catch (e) { /* ignore */ }
}

let filterDebounce;
[filterStream, filterExperience, filterLocation].forEach(el => {
    el.addEventListener('change', fetchJobs);
});

filterSearch.addEventListener('input', () => {
    clearTimeout(filterDebounce);
    filterDebounce = setTimeout(fetchJobs, 300);
});

clearJobFilters.addEventListener('click', () => {
    filterStream.value = '';
    filterExperience.value = '';
    filterLocation.value = '';
    filterSearch.value = '';
    fetchJobs();
});

// Init jobs
fetchSavedJobs().then(() => fetchJobs());

// ========== RESUME ANALYZER ==========
const uploadDropzone = document.getElementById('uploadDropzone');
const resumeFileInput = document.getElementById('resumeFileInput');
const uploadFileInfo = document.getElementById('uploadFileInfo');
const uploadFileName = document.getElementById('uploadFileName');
const removeFileBtn = document.getElementById('removeFileBtn');
const analyzeResumeBtn = document.getElementById('analyzeResumeBtn');
const analyzeLoading = document.getElementById('analyzeLoading');
const resumeResults = document.getElementById('resumeResults');
let selectedFile = null;

uploadDropzone.addEventListener('click', () => resumeFileInput.click());

uploadDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadDropzone.classList.add('dragover');
});

uploadDropzone.addEventListener('dragleave', () => {
    uploadDropzone.classList.remove('dragover');
});

uploadDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadDropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        handleFileSelect(e.dataTransfer.files[0]);
    }
});

resumeFileInput.addEventListener('change', () => {
    if (resumeFileInput.files.length) {
        handleFileSelect(resumeFileInput.files[0]);
    }
});

function handleFileSelect(file) {
    if (!file.name.match(/\.(pdf|txt)$/i)) {
        alert('Please upload a PDF or TXT file');
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        alert('File size must be under 5MB');
        return;
    }
    selectedFile = file;
    uploadDropzone.style.display = 'none';
    uploadFileInfo.style.display = 'flex';
    uploadFileName.textContent = file.name;
    analyzeResumeBtn.disabled = false;
}

removeFileBtn.addEventListener('click', () => {
    selectedFile = null;
    resumeFileInput.value = '';
    uploadDropzone.style.display = 'flex';
    uploadFileInfo.style.display = 'none';
    analyzeResumeBtn.disabled = true;
});

analyzeResumeBtn.addEventListener('click', async () => {
    if (!selectedFile) return;

    analyzeResumeBtn.style.display = 'none';
    analyzeLoading.style.display = 'flex';
    resumeResults.style.display = 'none';

    const formData = new FormData();
    formData.append('resume', selectedFile);
    formData.append('stream', userStream);

    try {
        const res = await fetch(`${API_BASE}/api/resume/analyze`, {
            method: 'POST',
            body: formData
        });
        const data = await res.json();

        if (data.success) {
            displayResumeResults(data.data);
        }
    } catch (err) {
        alert('Server not running. Start with: node server.js');
    } finally {
        analyzeLoading.style.display = 'none';
        analyzeResumeBtn.style.display = 'flex';
    }
});

function displayResumeResults(result) {
    resumeResults.style.display = 'grid';

    // Animate score
    const scoreCircle = document.getElementById('scoreCircle');
    const scoreNumber = document.getElementById('scoreNumber');
    const scoreMessage = document.getElementById('scoreMessage');
    const circumference = 2 * Math.PI * 52; // r=52
    const offset = circumference - (result.score / 100) * circumference;

    setTimeout(() => {
        scoreCircle.style.strokeDashoffset = offset;
    }, 100);

    // Animate number
    let current = 0;
    const interval = setInterval(() => {
        current++;
        scoreNumber.textContent = current;
        if (current >= result.score) clearInterval(interval);
    }, 20);

    // Score color
    if (result.score >= 75) {
        scoreCircle.style.stroke = '#22C55E';
        scoreMessage.textContent = 'Great resume! Keep it up.';
    } else if (result.score >= 50) {
        scoreCircle.style.stroke = '#F97316';
        scoreMessage.textContent = 'Good start, but room for improvement.';
    } else {
        scoreCircle.style.stroke = '#EF4444';
        scoreMessage.textContent = 'Your resume needs significant improvement.';
    }

    // Update skill score in header
    document.getElementById('skillScore').textContent = result.score + '/100';

    // Strengths
    document.getElementById('strengthsList').innerHTML =
        result.strengths.map(s => `<li>${s}</li>`).join('') || '<li>No strengths detected</li>';

    // Weaknesses
    document.getElementById('weaknessesList').innerHTML =
        result.weaknesses.map(w => `<li>${w}</li>`).join('') || '<li>No weaknesses found</li>';

    // Suggestions
    document.getElementById('suggestionsList').innerHTML =
        result.suggestions.map(s => `<li>${s}</li>`).join('') || '<li>No suggestions</li>';

    // Skills found
    document.getElementById('skillsFoundTags').innerHTML =
        result.foundSkills.map(s => `<span class="skill-tag">${s}</span>`).join('') || '<span class="skill-tag">None detected</span>';

    // Missing skills
    document.getElementById('missingSkillsTags').innerHTML =
        result.missingSkills.map(s => `<span class="skill-tag">${s}</span>`).join('') || '<span class="skill-tag">All core skills present!</span>';
}

// ========== INTERVIEW PREP ==========
const interviewStart = document.getElementById('interviewStart');
const interviewSession = document.getElementById('interviewSession');
const interviewSummary = document.getElementById('interviewSummary');
const startInterviewBtn = document.getElementById('startInterviewBtn');
const submitAnswerBtn = document.getElementById('submitAnswerBtn');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');
const retryInterviewBtn = document.getElementById('retryInterviewBtn');
const interviewAnswer = document.getElementById('interviewAnswer');
const charCount = document.getElementById('charCount');

let selectedCategory = null;
let selectedDifficulty = '';
let interviewSessionId = null;
let currentQuestion = null;

// Category selection
document.querySelectorAll('.interview-cat-card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.interview-cat-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedCategory = card.dataset.category;
        startInterviewBtn.disabled = false;
    });
});

// Difficulty selection
document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedDifficulty = btn.dataset.difficulty;
    });
});

// Char count
interviewAnswer.addEventListener('input', () => {
    charCount.textContent = interviewAnswer.value.length + ' characters';
});

// Start interview
startInterviewBtn.addEventListener('click', async () => {
    if (!selectedCategory) return;

    startInterviewBtn.innerHTML = '<div class="spinner" style="width:20px;height:20px;border-width:2px;margin:0 auto"></div>';

    try {
        const res = await fetch(`${API_BASE}/api/interview/start`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category: selectedCategory, difficulty: selectedDifficulty || undefined })
        });
        const data = await res.json();

        if (data.success) {
            interviewSessionId = data.sessionId;
            currentQuestion = data.firstQuestion;
            interviewStart.style.display = 'none';
            interviewSession.style.display = 'block';
            displayQuestion(currentQuestion, 1, data.totalQuestions);
        }
    } catch (err) {
        alert('Server not running. Start with: node server.js');
    } finally {
        startInterviewBtn.innerHTML = '<i class="fas fa-play"></i> Start Mock Interview';
    }
});

function displayQuestion(question, num, total) {
    document.getElementById('interviewProgress').textContent = `Question ${num} of ${total}`;
    document.getElementById('interviewProgressFill').style.width = `${(num / total) * 100}%`;
    document.getElementById('iqDifficulty').textContent = question.difficulty;
    document.getElementById('iqCategory').textContent = formatCategory(question.category);
    document.getElementById('iqQuestion').textContent = question.question;
    interviewAnswer.value = '';
    charCount.textContent = '0 characters';
    document.getElementById('interviewFeedback').style.display = 'none';
    submitAnswerBtn.style.display = 'flex';
    interviewAnswer.focus();
}

function formatCategory(cat) {
    const map = {
        'technical_dsa': 'DSA',
        'technical_core': 'Core Subjects',
        'hr': 'HR',
        'aptitude': 'Aptitude'
    };
    return map[cat] || cat;
}

// Submit answer
submitAnswerBtn.addEventListener('click', async () => {
    const answer = interviewAnswer.value.trim();
    if (!answer) {
        interviewAnswer.style.borderColor = '#EF4444';
        setTimeout(() => interviewAnswer.style.borderColor = '', 2000);
        return;
    }

    submitAnswerBtn.innerHTML = '<div class="spinner" style="width:18px;height:18px;border-width:2px"></div> Evaluating...';

    try {
        const res = await fetch(`${API_BASE}/api/interview/answer`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId: interviewSessionId, answer })
        });
        const data = await res.json();

        if (data.success) {
            submitAnswerBtn.style.display = 'none';
            displayFeedback(data);

            if (!data.hasNext) {
                nextQuestionBtn.innerHTML = 'View Results <i class="fas fa-trophy"></i>';
                nextQuestionBtn.onclick = () => displaySummary(data.summary);
            } else {
                currentQuestion = data.nextQuestion;
                const progressText = document.getElementById('interviewProgress').textContent;
                const match = progressText.match(/(\d+) of (\d+)/);
                const nextNum = parseInt(match[1]) + 1;
                const total = parseInt(match[2]);
                nextQuestionBtn.innerHTML = 'Next Question <i class="fas fa-arrow-right"></i>';
                nextQuestionBtn.onclick = () => displayQuestion(currentQuestion, nextNum, total);
            }
        }
    } catch (err) {
        alert('Error submitting answer');
    } finally {
        submitAnswerBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Answer';
    }
});

function displayFeedback(data) {
    const feedbackDiv = document.getElementById('interviewFeedback');
    feedbackDiv.style.display = 'flex';

    const scoreCircle = document.getElementById('feedbackScoreCircle');
    const score = data.score;
    if (score >= 80) scoreCircle.style.background = 'var(--green)';
    else if (score >= 60) scoreCircle.style.background = 'var(--gradient)';
    else if (score >= 40) scoreCircle.style.background = 'var(--orange)';
    else scoreCircle.style.background = 'var(--red)';

    document.getElementById('feedbackScore').textContent = score;
    document.getElementById('feedbackText').textContent = data.feedback;
    document.getElementById('feedbackSample').textContent = data.sampleAnswer;
    document.getElementById('feedbackTip').textContent = data.tips;
}

function displaySummary(summary) {
    interviewSession.style.display = 'none';
    interviewSummary.style.display = 'block';

    document.getElementById('summaryScoreBig').textContent = summary.averageScore;

    if (summary.averageScore >= 75) {
        document.getElementById('summaryMessage').textContent = 'Excellent! You are well-prepared.';
    } else if (summary.averageScore >= 50) {
        document.getElementById('summaryMessage').textContent = 'Good effort! Keep practicing.';
    } else {
        document.getElementById('summaryMessage').textContent = 'Needs improvement. Review the topics and try again.';
    }

    const breakdown = document.getElementById('summaryBreakdown');
    breakdown.innerHTML = summary.answers.map((a, i) => {
        let bg;
        if (a.score >= 80) bg = 'var(--green)';
        else if (a.score >= 60) bg = 'var(--primary)';
        else if (a.score >= 40) bg = 'var(--orange)';
        else bg = 'var(--red)';

        const scoreColor = a.score >= 80 ? 'var(--green)' : a.score >= 60 ? 'var(--primary)' : a.score >= 40 ? 'var(--orange)' : 'var(--red)';

        return `
            <div class="summary-item">
                <div class="summary-item-num" style="background:${bg}">${i + 1}</div>
                <div class="summary-item-content">
                    <h5>Q${i + 1}: ${summary.answers[i].feedback.substring(0, 50)}...</h5>
                    <p>Keywords matched: ${a.matchedKeywords.length}</p>
                </div>
                <span class="summary-item-score" style="color:${scoreColor}">${a.score}%</span>
            </div>
        `;
    }).join('');
}

// Retry
retryInterviewBtn.addEventListener('click', () => {
    interviewSummary.style.display = 'none';
    interviewStart.style.display = 'block';
    selectedCategory = null;
    document.querySelectorAll('.interview-cat-card').forEach(c => c.classList.remove('selected'));
    startInterviewBtn.disabled = true;
});

// ========== SKILL GAP ==========
let skillGapLoaded = false;

async function loadSkillGap() {
    try {
        const res = await fetch(`${API_BASE}/api/skills/gap?stream=${userStream}`);
        const data = await res.json();

        if (data.success) {
            skillGapLoaded = true;
            const { gaps, strong, overallScore, totalSkills, relevantCareers } = data.data;

            // Score ring
            const sgCircle = document.getElementById('sgScoreCircle');
            const circumference = 2 * Math.PI * 52;
            const offset = circumference - (overallScore / 100) * circumference;
            setTimeout(() => { sgCircle.style.strokeDashoffset = offset; }, 100);

            let current = 0;
            const sgNum = document.getElementById('sgScoreNumber');
            const interval = setInterval(() => {
                current++;
                sgNum.textContent = current;
                if (current >= overallScore) clearInterval(interval);
            }, 25);

            if (overallScore >= 70) {
                document.getElementById('sgScoreMsg').textContent = 'You are well-prepared for placements!';
                sgCircle.style.stroke = '#22C55E';
            } else if (overallScore >= 40) {
                document.getElementById('sgScoreMsg').textContent = 'Good progress, keep learning!';
                sgCircle.style.stroke = '#F97316';
            } else {
                document.getElementById('sgScoreMsg').textContent = 'Focus on building core skills.';
                sgCircle.style.stroke = '#EF4444';
            }

            document.getElementById('sgStrong').textContent = strong.length;
            document.getElementById('sgGaps').textContent = gaps.length;
            document.getElementById('sgTotal').textContent = totalSkills;
            document.getElementById('skillScore').textContent = overallScore + '%';

            // Gaps list
            document.getElementById('sgGapsList').innerHTML = gaps.map(s => `
                <div class="sg-skill-item">
                    <div class="sg-skill-icon gap"><i class="fas fa-times"></i></div>
                    <div class="sg-skill-info">
                        <h5>${s.name}</h5>
                        <span>${s.priority} • ${s.proficiency} level expected</span>
                    </div>
                    ${s.recommendation ? `<div class="sg-skill-action"><a href="${s.recommendation.url}">Learn Now</a></div>` : ''}
                </div>
            `).join('') || '<p style="color:var(--gray-400);padding:16px">No skill gaps found — you are well-prepared!</p>';

            // Strong list
            document.getElementById('sgStrongList').innerHTML = strong.map(s => `
                <div class="sg-skill-item">
                    <div class="sg-skill-icon strong"><i class="fas fa-check"></i></div>
                    <div class="sg-skill-info">
                        <h5>${s.name}</h5>
                        <span>${s.priority} • ${s.proficiency}</span>
                    </div>
                </div>
            `).join('') || '<p style="color:var(--gray-400);padding:16px">Keep learning to build your strengths!</p>';

            // Career paths
            document.getElementById('careerCards').innerHTML = relevantCareers.map(c => `
                <div class="career-card">
                    <h4>${c.title}</h4>
                    <span class="career-salary"><i class="fas fa-indian-rupee-sign"></i> ${c.averageSalary}</span>
                    <div class="career-skills-row">
                        ${c.requiredSkills.map(s => `<span>${s}</span>`).join('')}
                    </div>
                </div>
            `).join('');
        }
    } catch (err) {
        document.getElementById('sgScoreMsg').textContent = 'Start server: node server.js';
    }
}

// ========== ROADMAP ==========
let roadmapLoaded = false;

async function loadRoadmap() {
    try {
        const res = await fetch(`${API_BASE}/api/roadmap?stream=${userStream}`);
        const data = await res.json();

        if (data.success) {
            roadmapLoaded = true;
            const timeline = document.getElementById('roadmapTimeline');

            timeline.innerHTML = data.data.map(step => {
                const iconClass = step.status === 'completed' ? 'fa-check' :
                                  step.status === 'current' ? step.icon : 'fa-lock';
                const taskIcon = step.status === 'completed' ? 'fa-check-circle' :
                                 step.status === 'current' ? 'fa-circle-dot' : 'fa-circle';

                return `
                    <div class="roadmap-step ${step.status}">
                        <div class="roadmap-step-dot ${step.status}">
                            <i class="fas ${iconClass}"></i>
                        </div>
                        <div class="roadmap-step-card">
                            <div class="roadmap-step-header">
                                <h4>Step ${step.step}: ${step.title}</h4>
                                <span class="roadmap-duration">${step.duration}</span>
                            </div>
                            <p>${step.description}</p>
                            <ul class="roadmap-tasks">
                                ${step.tasks.map(t => `<li><i class="fas ${taskIcon}"></i>${t}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `;
            }).join('');
        }
    } catch (err) {
        document.getElementById('roadmapTimeline').innerHTML = `
            <div class="jobs-empty">
                <i class="fas fa-server"></i>
                <h3>Server not running</h3>
                <p>Start the server with: <code>node server.js</code></p>
            </div>
        `;
    }
}

// ========== TOPBAR SEARCH ==========
const topbarSearch = document.getElementById('topbarSearch');
if (topbarSearch) {
    topbarSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            // Switch to jobs tab and search
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));
            document.querySelector('[data-tab="jobs"]').classList.add('active');
            document.getElementById('tab-jobs').classList.add('active');
            filterSearch.value = topbarSearch.value;
            fetchJobs();
        }
    });
}
