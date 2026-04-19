// Mock Data
const mockJobs = [
    { id: 1, title: 'Senior Frontend Engineer', company: 'Google', location: 'Remote', requiredSkills: ['React', 'TypeScript', 'UI/UX Design', 'Performance Optimization'], matchScore: 92 },
    { id: 2, title: 'Fullstack Developer', company: 'Netflix', location: 'Los Gatos, CA', requiredSkills: ['Node.js', 'React', 'AWS', 'GraphQL', 'Microservices'], matchScore: 78 },
    { id: 3, title: 'UI Engineer', company: 'Stripe', location: 'San Francisco, CA', requiredSkills: ['JavaScript', 'CSS', 'Figma', 'Vue', 'Design Systems'], matchScore: 85 }
];

let applications = [];

// DOM Elements
const views = document.querySelectorAll('.view');
const navBtns = document.querySelectorAll('.nav-btn');
const jobsContainer = document.getElementById('jobs-container');
const appsContainer = document.getElementById('applications-container');
const statApplied = document.getElementById('stat-applied');

// Modal Elements
const aiModal = document.getElementById('ai-modal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const genLoading = document.getElementById('gen-loading');
const genSuccess = document.getElementById('gen-success');
const modalActions = document.getElementById('modal-actions');
const progressBar = document.getElementById('ai-progress-bar');
const loadingText = document.getElementById('loading-text');

// State
let currentlyApplyingJob = null;

// Initialize
function init() {
    renderJobs();
    setupNavigation();
    setupModals();
}

// Navigation Logic
function setupNavigation() {
    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = btn.dataset.target;
            
            // Update buttons
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update views
            views.forEach(v => {
                if(v.id === target) {
                    v.classList.remove('hidden');
                } else {
                    v.classList.add('hidden');
                }
            });
        });
    });
}

// Render Jobs Feed
function renderJobs() {
    jobsContainer.innerHTML = '';
    
    // Sort mock jobs by match score
    const sortedJobs = [...mockJobs].sort((a, b) => b.matchScore - a.matchScore);
    
    sortedJobs.forEach(job => {
        const hasApplied = applications.some(app => app.job.id === job.id);
        
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <div class="job-header">
                <div>
                    <h3 class="job-title">${job.title}</h3>
                    <div class="job-company">${job.company} • ${job.location}</div>
                </div>
                <div class="job-match">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" style="margin-right:4px;"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    ${job.matchScore}% Match
                </div>
            </div>
            
            <div class="job-skills">
                ${job.requiredSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
            
            <div style="margin-top: 8px;">
                ${hasApplied 
                    ? `<button class="btn btn-secondary" disabled style="opacity:0.7;">
                         <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" style="margin-right: 6px;"><polyline points="20 6 9 17 4 12"></polyline></svg> Applied
                       </button>` 
                    : `<button class="btn btn-primary" onclick="startAITailoring(${job.id})">
                         <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" style="margin-right: 6px;"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                         Apply with AI
                       </button>`
                }
            </div>
        `;
        jobsContainer.appendChild(card);
    });
}

// AI Orchestration Flow
window.startAITailoring = function(jobId) {
    currentlyApplyingJob = mockJobs.find(j => j.id === jobId);
    
    // Reset Modal State
    genLoading.classList.remove('hidden');
    genSuccess.classList.add('hidden');
    modalActions.classList.add('hidden');
    progressBar.style.width = '0%';
    
    document.getElementById('step-1').className = 'pending';
    document.getElementById('step-2').className = 'pending';
    document.getElementById('step-3').className = 'pending';
    
    aiModal.classList.remove('hidden');
    
    // Mock the AI Generation Process Pipeline
    simulateAIGeneration();
}

function simulateAIGeneration() {
    // Step 1: Extract Keywords
    setTimeout(() => {
        document.getElementById('step-1').className = 'active';
        progressBar.style.width = '33%';
        loadingText.textContent = 'Extracting Keywords from JD...';
    }, 500);
    
    // Step 2: Matching Profile
    setTimeout(() => {
        document.getElementById('step-1').className = 'done';
        document.getElementById('step-2').className = 'active';
        progressBar.style.width = '66%';
        loadingText.textContent = 'Matching with Master Profile...';
    }, 1800);
    
    // Step 3: Writing Resume
    setTimeout(() => {
        document.getElementById('step-2').className = 'done';
        document.getElementById('step-3').className = 'active';
        progressBar.style.width = '90%';
        loadingText.textContent = 'Re-writing bullet points...';
    }, 3200);
    
    // Finalize Success
    setTimeout(() => {
        document.getElementById('step-3').className = 'done';
        progressBar.style.width = '100%';
        
        setTimeout(showSuccessPreview, 400);
    }, 4500);
}

function showSuccessPreview() {
    genLoading.classList.add('hidden');
    genSuccess.classList.remove('hidden');
    modalActions.classList.remove('hidden');
    
    // Populate Preview Data dynamically based on job and current input
    const userName = document.getElementById('prof-name').value || 'User';
    document.getElementById('preview-name').textContent = userName;
    document.getElementById('preview-role').textContent = `Tailored for: ${currentlyApplyingJob.title}`;
    
    let skills = currentlyApplyingJob.requiredSkills;
    document.getElementById('preview-summary').textContent = `Highly driven ${currentlyApplyingJob.title} with a proven track record delivering scalable solutions. Expert in ${skills[0]} and ${skills[1] ? skills[1] : 'Modern UI/UX'}, bridging the gap between design and robust architecture.`;
    
    document.getElementById('preview-bullet').textContent = `• Engineered dynamic UI components using ${skills[0]}, reducing bundle size by 30% and significantly improving Lighthouse performance scores.`;
    
    document.getElementById('preview-skills').innerHTML = skills
        .map(skill => `<span class="skill-tag matched">${skill}</span>`).join('');
}

function setupModals() {
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            aiModal.classList.add('hidden');
            currentlyApplyingJob = null;
        });
    });
    
    document.getElementById('confirm-apply-btn').addEventListener('click', () => {
        submitApplication();
    });
}

function submitApplication() {
    applications.push({
        id: Date.now(),
        job: currentlyApplyingJob,
        status: 'Applied (Under Review)',
        date: new Date().toLocaleDateString()
    });
    
    aiModal.classList.add('hidden');
    showToast();
    renderJobs(); // Re-render Jobs to show 'Applied' disabled button
    renderDashboard();
    
    // Auto-switch to dashboard view to track application
    navBtns[2].click();
}

function renderDashboard() {
    statApplied.textContent = applications.length;
    
    if (applications.length === 0) return;
    
    appsContainer.innerHTML = '';
    
    const sortedApps = [...applications].reverse(); // Show latest first
    
    sortedApps.forEach(app => {
        const div = document.createElement('div');
        div.className = 'application-item';
        div.innerHTML = `
            <div class="application-info">
                <h4>${app.job.title}</h4>
                <p>${app.job.company} • Applied ${app.date}</p>
                <div style="margin-top: 8px;">
                    <a href="#" style="font-size: 0.8rem; color: var(--primary); text-decoration: none;">View Tailored AI Resume Generated</a>
                </div>
            </div>
            <div class="status-badge">${app.status}</div>
        `;
        appsContainer.appendChild(div);
    });
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3500);
}

// Start Application
init();
