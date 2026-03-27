const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

// Load data
const jobs = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'jobs.json'), 'utf-8'));
const questions = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'questions.json'), 'utf-8'));
const skills = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'skills.json'), 'utf-8'));

// In-memory DB
const savedJobs = {};
const interviewSessions = {};
const resumeAnalyses = {};

// ========== JOBS API ==========
app.get('/api/jobs', (req, res) => {
    let filtered = [...jobs];
    const { stream, location, experience, skill, search, salary } = req.query;
    if (stream) filtered = filtered.filter(j => j.requiredStream === stream);
    if (location) filtered = filtered.filter(j => j.location.toLowerCase().includes(location.toLowerCase()));
    if (experience) filtered = filtered.filter(j => j.experience === experience);
    if (skill) filtered = filtered.filter(j => j.skills.some(s => s.toLowerCase().includes(skill.toLowerCase())));
    if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(j => j.role.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.description.toLowerCase().includes(q));
    }
    if (salary) {
        if (salary === 'low') filtered = filtered.filter(j => j.salary.includes('3') || j.salary.includes('4') || j.salary.includes('5'));
        if (salary === 'mid') filtered = filtered.filter(j => j.salary.includes('8') || j.salary.includes('10') || j.salary.includes('12') || j.salary.includes('14'));
        if (salary === 'high') filtered = filtered.filter(j => j.salary.includes('20') || j.salary.includes('25') || j.salary.includes('28') || j.salary.includes('45'));
    }

    // Calculate match % based on user skills
    const userStream = req.query.userStream || 'CSE';
    const streamSkillNames = (skills.streamSkills[userStream] || []).map(s => s.name.toLowerCase());
    filtered = filtered.map(j => {
        const jobSkills = j.skills.map(s => s.toLowerCase());
        const matching = jobSkills.filter(s => streamSkillNames.some(us => us.includes(s) || s.includes(us)));
        const matchPercent = Math.min(95, Math.round((matching.length / jobSkills.length) * 100) + Math.floor(Math.random() * 15));
        return { ...j, matchPercent };
    });

    res.json({ success: true, data: filtered, total: filtered.length });
});

app.post('/api/jobs/save', (req, res) => {
    const { userId, jobId } = req.body;
    const key = userId || 'default';
    if (!savedJobs[key]) savedJobs[key] = [];
    const idx = savedJobs[key].indexOf(jobId);
    if (idx > -1) { savedJobs[key].splice(idx, 1); res.json({ saved: false }); }
    else { savedJobs[key].push(jobId); res.json({ saved: true }); }
});

app.get('/api/jobs/saved', (req, res) => {
    const key = req.query.userId || 'default';
    res.json({ savedIds: savedJobs[key] || [] });
});

// ========== RESUME ANALYZER API ==========
app.post('/api/resume/analyze', upload.single('resume'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const text = req.file.buffer.toString('utf-8').toLowerCase();
    const userStream = req.body.stream || 'CSE';
    const streamSkillList = skills.streamSkills[userStream] || skills.streamSkills['CSE'];

    // Analyze
    const strengths = [];
    const weaknesses = [];
    const suggestions = [];
    let score = 40;

    // Check for key sections
    const sections = { education: /education|university|college|degree|bachelor/i, experience: /experience|work|internship|project/i, skills: /skills|technologies|tools|programming/i, contact: /email|phone|contact|linkedin/i };
    Object.entries(sections).forEach(([name, regex]) => {
        if (regex.test(text)) { strengths.push(`Has ${name} section`); score += 5; }
        else { weaknesses.push(`Missing ${name} section`); suggestions.push(`Add a clear ${name} section`); }
    });

    // Check skills presence
    let skillsFound = 0;
    const foundSkills = [];
    const missingSkills = [];
    streamSkillList.forEach(s => {
        if (text.includes(s.name.toLowerCase())) { skillsFound++; foundSkills.push(s.name); }
        else if (s.priority === 'Core') { missingSkills.push(s.name); }
    });
    score += Math.min(30, skillsFound * 5);
    if (skillsFound >= 5) strengths.push(`Strong technical skills (${skillsFound} relevant skills found)`);
    else weaknesses.push(`Limited technical skills listed (only ${skillsFound} found)`);
    if (missingSkills.length > 0) suggestions.push(`Add these core skills: ${missingSkills.slice(0, 3).join(', ')}`);

    // Check for projects
    if (/project|built|developed|created|implemented/i.test(text)) { strengths.push('Includes project descriptions'); score += 5; }
    else { weaknesses.push('No projects mentioned'); suggestions.push('Add 2-3 relevant projects with descriptions'); }

    // Check for metrics
    if (/\d+%|\d+ users|\d+x|improved|increased|reduced/i.test(text)) { strengths.push('Uses quantifiable metrics'); score += 5; }
    else { suggestions.push('Quantify achievements with numbers (e.g., "improved performance by 30%")'); }

    // Check for certifications
    if (/certif|course|udemy|coursera|aws|google/i.test(text)) { strengths.push('Has certifications/courses'); score += 3; }
    else suggestions.push('Add relevant certifications to stand out');

    // Length check
    const wordCount = text.split(/\s+/).length;
    if (wordCount < 100) { weaknesses.push('Resume is too short'); suggestions.push('Expand your resume with more details'); }
    else if (wordCount > 800) { weaknesses.push('Resume may be too long'); suggestions.push('Keep resume concise (1-2 pages)'); }
    else strengths.push('Good resume length');

    score = Math.min(98, Math.max(25, score));

    const id = uuidv4();
    const result = { id, score, strengths, weaknesses, suggestions, foundSkills, missingSkills: missingSkills.slice(0, 5), wordCount, analyzedAt: new Date().toISOString() };
    resumeAnalyses[id] = result;
    res.json({ success: true, data: result });
});

// ========== INTERVIEW API ==========
app.get('/api/interview/questions', (req, res) => {
    const { category, difficulty, count } = req.query;
    let pool = [];
    if (category && questions[category]) pool = questions[category];
    else pool = Object.values(questions).flat();
    if (difficulty) pool = pool.filter(q => q.difficulty === difficulty);
    const n = Math.min(parseInt(count) || 5, pool.length);
    const shuffled = pool.sort(() => 0.5 - Math.random()).slice(0, n);
    res.json({ success: true, data: shuffled });
});

app.post('/api/interview/start', (req, res) => {
    const { category, difficulty } = req.body;
    let pool = [];
    if (category && questions[category]) pool = questions[category];
    else pool = Object.values(questions).flat();
    if (difficulty) pool = pool.filter(q => q.difficulty === difficulty);
    const selected = pool.sort(() => 0.5 - Math.random()).slice(0, 5);
    const sessionId = uuidv4();
    interviewSessions[sessionId] = { questions: selected, answers: [], currentIndex: 0, startedAt: new Date().toISOString() };
    res.json({ success: true, sessionId, totalQuestions: selected.length, firstQuestion: selected[0] });
});

app.post('/api/interview/answer', (req, res) => {
    const { sessionId, answer } = req.body;
    const session = interviewSessions[sessionId];
    if (!session) return res.status(404).json({ error: 'Session not found' });

    const currentQ = session.questions[session.currentIndex];
    const answerLower = (answer || '').toLowerCase();
    const matchedKeywords = currentQ.expectedKeywords.filter(kw => answerLower.includes(kw.toLowerCase()));
    const keywordScore = Math.round((matchedKeywords.length / currentQ.expectedKeywords.length) * 100);
    const lengthScore = Math.min(100, Math.round((answer.length / 200) * 60));
    const totalScore = Math.min(100, Math.round(keywordScore * 0.7 + lengthScore * 0.3));

    let feedback;
    if (totalScore >= 80) feedback = 'Excellent answer! You covered the key concepts thoroughly.';
    else if (totalScore >= 60) feedback = 'Good answer. Consider mentioning: ' + currentQ.expectedKeywords.filter(kw => !answerLower.includes(kw.toLowerCase())).slice(0, 2).join(', ');
    else if (totalScore >= 40) feedback = 'Decent attempt. Try to include: ' + currentQ.expectedKeywords.filter(kw => !answerLower.includes(kw.toLowerCase())).slice(0, 3).join(', ');
    else feedback = 'Needs improvement. Key concepts to cover: ' + currentQ.expectedKeywords.slice(0, 3).join(', ');

    session.answers.push({ questionId: currentQ.id, answer, score: totalScore, feedback, matchedKeywords });
    session.currentIndex++;

    const hasNext = session.currentIndex < session.questions.length;
    const nextQuestion = hasNext ? session.questions[session.currentIndex] : null;

    let summary = null;
    if (!hasNext) {
        const avgScore = Math.round(session.answers.reduce((a, b) => a + b.score, 0) / session.answers.length);
        summary = { averageScore: avgScore, totalQuestions: session.questions.length, answers: session.answers };
    }

    res.json({ success: true, score: totalScore, feedback, sampleAnswer: currentQ.sampleAnswer, tips: currentQ.tips, hasNext, nextQuestion, summary });
});

// ========== SKILLS API ==========
app.get('/api/skills/gap', (req, res) => {
    const userStream = req.query.stream || 'CSE';
    const userSkillsRaw = req.query.userSkills || '';
    const userSkills = userSkillsRaw ? userSkillsRaw.split(',').map(s => s.trim().toLowerCase()) : [];
    const streamSkillList = skills.streamSkills[userStream] || skills.streamSkills['CSE'];

    const analysis = streamSkillList.map(s => {
        const hasSkill = userSkills.some(us => us.includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(us));
        const recommendation = skills.courseRecommendations[s.name] || null;
        return { ...s, hasSkill, recommendation };
    });

    const gaps = analysis.filter(s => !s.hasSkill);
    const strong = analysis.filter(s => s.hasSkill);
    const overallScore = Math.round((strong.length / analysis.length) * 100);

    const relevantCareers = skills.careerPaths.filter(c => c.streams.includes(userStream));

    res.json({ success: true, data: { gaps, strong, overallScore, totalSkills: analysis.length, relevantCareers } });
});

// ========== ROADMAP API ==========
app.get('/api/roadmap', (req, res) => {
    const userStream = req.query.stream || 'CSE';
    const roadmapSteps = [
        { step: 1, title: 'Build Foundation', description: 'Master core subjects and programming fundamentals for your stream', duration: 'Month 1-2', tasks: ['Complete core subject courses', 'Practice basic coding daily', 'Build strong fundamentals'], icon: 'fa-book', status: 'completed' },
        { step: 2, title: 'Develop Skills', description: 'Learn in-demand technologies and build hands-on projects', duration: 'Month 3-4', tasks: ['Learn 2-3 key technologies', 'Build 3+ portfolio projects', 'Start competitive programming'], icon: 'fa-code', status: 'current' },
        { step: 3, title: 'Practice & Prepare', description: 'Solve problems, take mock tests, and prepare for interviews', duration: 'Month 5-6', tasks: ['Solve 200+ DSA problems', 'Take mock interviews', 'Practice aptitude & reasoning'], icon: 'fa-clipboard-check', status: 'upcoming' },
        { step: 4, title: 'Build Profile', description: 'Create resume, LinkedIn profile, and online portfolio', duration: 'Month 7', tasks: ['Create ATS-friendly resume', 'Build LinkedIn profile', 'Contribute to open source'], icon: 'fa-user-tie', status: 'upcoming' },
        { step: 5, title: 'Apply & Get Placed', description: 'Apply to companies, attend interviews, and land your dream job', duration: 'Month 8+', tasks: ['Apply to 20+ companies', 'Attend placement drives', 'Negotiate offers'], icon: 'fa-trophy', status: 'upcoming' }
    ];
    res.json({ success: true, data: roadmapSteps });
});

// Serve pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.listen(PORT, () => {
    console.log(`\n  SkillForge AI Server running at http://localhost:${PORT}\n`);
    console.log(`  Pages:`);
    console.log(`    Landing:    http://localhost:${PORT}/`);
    console.log(`    Dashboard:  http://localhost:${PORT}/dashboard.html`);
    console.log(`    Courses:    http://localhost:${PORT}/courses.html`);
    console.log(`    Placement:  http://localhost:${PORT}/placement.html\n`);
});
