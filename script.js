// Resume Builder Pro - Main Application Class
class ResumeBuilderPro {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 5;
        this.resumeData = {
            personal: {},
            education: [],
            experience: [],
            skills: {
                technical: [],
                soft: []
            },
            projects: []
        };
        this.currentTemplate = 'modern';
        
        this.init();
    }

    init() {
        this.attachEventListeners();
        this.initializeEmptySections();
        this.updateProgress();
        this.updatePreview();
        this.initializeHRFeatures();
        this.animateStats();
        this.initializeAIAssistant();
    }

    // HR Impression Features
    initializeHRFeatures() {
        // Floating feature pills
        document.querySelectorAll('.feature-pill').forEach(pill => {
            pill.addEventListener('click', (e) => {
                const feature = e.currentTarget.dataset.feature;
                this.handleFeatureClick(feature);
            });
        });

        // AI Assistant
        const aiAvatar = document.querySelector('.ai-avatar');
        const aiBubble = document.getElementById('ai-bubble');
        
        aiAvatar.addEventListener('click', () => {
            aiBubble.classList.toggle('active');
            if (aiBubble.classList.contains('active')) {
                this.showAISuggestion();
            }
        });

        // Resume scoring
        this.calculateResumeScore();
        setInterval(() => this.calculateResumeScore(), 5000);
    }

    handleFeatureClick(feature) {
        switch(feature) {
            case 'ai-scan':
                this.performAIScan();
                break;
            case 'hr-tips':
                this.showHRTips();
                break;
            case 'score':
                this.showDetailedScore();
                break;
            case 'keywords':
                this.showKeywordAnalysis();
                break;
        }
    }

    performAIScan() {
        this.showNotification('🤖 AI Scanning your resume...', 'info');
        
        setTimeout(() => {
            const score = this.calculateResumeScore();
            const feedback = this.getAIFeedback(score);
            
            this.showNotification(`✅ AI Scan Complete! Score: ${score}%`, 'success');
            this.showNotification(feedback, 'info');
        }, 2000);
    }

    showHRTips() {
        const tips = [
            '💡 Use action verbs to start bullet points',
            '📊 Quantify achievements with numbers',
            '🎯 Tailor resume to job description',
            '📝 Keep summary to 2-3 sentences',
            '🔑 Include relevant keywords',
            '✅ Proofread for errors'
        ];
        
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        this.showNotification(randomTip, 'info');
    }

    showDetailedScore() {
        const score = this.calculateResumeScore();
        const breakdown = this.getScoreBreakdown();
        
        let message = `📊 Resume Score: ${score}%\n`;
        breakdown.forEach(item => {
            message += `• ${item.category}: ${item.score}%\n`;
        });
        
        this.showNotification(message, 'info');
    }

    showKeywordAnalysis() {
        const keywords = this.extractKeywords();
        const missingKeywords = this.getMissingKeywords();
        
        let message = `🔑 Found ${keywords.length} keywords\n`;
        message += `Missing: ${missingKeywords.join(', ')}`;
        
        this.showNotification(message, 'info');
    }

    calculateResumeScore() {
        let score = 0;
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        // Personal info (30 points)
        if (personal.fullName && personal.fullName !== 'Your Name') score += 5;
        if (personal.email && personal.email !== 'email@example.com') score += 5;
        if (personal.jobTitle && personal.jobTitle !== 'Professional Title') score += 5;
        if (personal.summary && personal.summary.length > 50) score += 10;
        if (personal.phone || personal.location) score += 5;
        
        // Skills (20 points)
        if (skills.technical.length > 0) score += 10;
        if (skills.soft.length > 0) score += 10;
        
        // Experience (25 points)
        if (experience.length > 0) {
            score += 10;
            experience.forEach(exp => {
                if (exp.description && exp.description.length > 50) score += 5;
            });
        }
        
        // Education (15 points)
        if (education.length > 0) score += 15;
        
        // Projects (10 points)
        if (projects.length > 0) score += 10;
        
        // Update display
        document.getElementById('resume-score').textContent = score;
        
        return score;
    }

    getScoreBreakdown() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        return [
            { category: 'Personal Info', score: this.calculatePersonalScore() },
            { category: 'Skills', score: this.calculateSkillsScore() },
            { category: 'Experience', score: this.calculateExperienceScore() },
            { category: 'Education', score: this.calculateEducationScore() },
            { category: 'Projects', score: this.calculateProjectsScore() }
        ];
    }

    calculatePersonalScore() {
        const { personal } = this.resumeData;
        let score = 0;
        
        if (personal.fullName) score += 20;
        if (personal.email) score += 20;
        if (personal.jobTitle) score += 20;
        if (personal.summary && personal.summary.length > 50) score += 20;
        if (personal.phone || personal.location) score += 20;
        
        return score;
    }

    calculateSkillsScore() {
        const { skills } = this.resumeData;
        let score = 0;
        
        if (skills.technical.length > 0) score += 50;
        if (skills.soft.length > 0) score += 50;
        
        return score;
    }

    calculateExperienceScore() {
        const { experience } = this.resumeData;
        let score = 0;
        
        if (experience.length > 0) {
            score += 40;
            experience.forEach(exp => {
                if (exp.description && exp.description.length > 50) score += 30;
            });
        }
        
        return score;
    }

    calculateEducationScore() {
        const { education } = this.resumeData;
        return education.length > 0 ? 100 : 0;
    }

    calculateProjectsScore() {
        const { projects } = this.resumeData;
        return projects.length > 0 ? 100 : 0;
    }

    extractKeywords() {
        const allText = JSON.stringify(this.resumeData).toLowerCase();
        const commonKeywords = [
            'leadership', 'management', 'communication', 'teamwork',
            'javascript', 'python', 'react', 'node.js', 'project management',
            'data analysis', 'marketing', 'sales', 'customer service',
            'problem solving', 'analytical', 'strategic', 'innovation'
        ];
        
        return commonKeywords.filter(keyword => allText.includes(keyword));
    }

    getMissingKeywords() {
        const allText = JSON.stringify(this.resumeData).toLowerCase();
        const importantKeywords = [
            'leadership', 'management', 'communication', 'teamwork',
            'problem solving', 'analytical', 'strategic'
        ];
        
        return importantKeywords.filter(keyword => !allText.includes(keyword));
    }

    getAIFeedback(score) {
        if (score >= 90) return '🌟 Excellent! Your resume is HR-ready!';
        if (score >= 80) return '👍 Great! Minor improvements needed.';
        if (score >= 70) return '📈 Good! Add more details to reach 80%+';
        if (score >= 60) return '⚠️ Needs work. Fill in more sections.';
        return '🔧 Start building your resume sections.';
    }

    // AI Assistant
    initializeAIAssistant() {
        setTimeout(() => {
            this.showAISuggestion();
        }, 3000);
    }

    showAISuggestion() {
        const aiBubble = document.getElementById('ai-bubble');
        const suggestions = [
            '💡 Add quantifiable achievements to impress HR!',
            '🎯 Include keywords from the job description.',
            '📊 Use numbers to show your impact (e.g., "Increased sales by 25%").',
            '✨ Keep your resume to one page for most positions.',
            '🔑 Highlight skills that match the job requirements.',
            '📝 Use action verbs like "Led", "Developed", "Achieved".'
        ];
        
        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
        aiBubble.querySelector('p').textContent = randomSuggestion;
        
        // Show bubble
        aiBubble.classList.add('active');
        
        // Hide after 5 seconds
        setTimeout(() => {
            aiBubble.classList.remove('active');
        }, 5000);
    }

    // Animated Stats
    animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            const increment = target / 50;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current);
            }, 40);
        });
    }

    // Event Listeners
    attachEventListeners() {
        // Navigation buttons
        document.querySelectorAll('.next-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const nextStep = parseInt(e.target.dataset.next);
                this.goToStep(nextStep);
            });
        });

        document.querySelectorAll('.prev-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const prevStep = parseInt(e.target.dataset.prev);
                this.goToStep(prevStep);
            });
        });

        // Form submission
        document.getElementById('resume-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.completeResume();
        });

        // Add buttons
        document.querySelector('.add-education-btn').addEventListener('click', () => this.addEducation());
        document.querySelector('.add-experience-btn').addEventListener('click', () => this.addExperience());
        document.querySelector('.add-project-btn').addEventListener('click', () => this.attachEventListeners());

        // Template selector
        document.getElementById('template-select').addEventListener('change', (e) => {
            this.currentTemplate = e.target.value;
            this.updatePreview();
        });

        // Auto-save on input
        document.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', () => {
                this.saveProgress();
            });
        });

        // Download button
        document.getElementById('download-btn').addEventListener('click', () => {
            this.downloadPDF();
        });

        // Modal buttons
        document.getElementById('edit-btn').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('final-download-btn').addEventListener('click', () => {
            this.downloadPDF();
            this.closeModal();
        });

        // Real-time preview updates
        document.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', () => {
                this.collectFormData();
                this.updatePreview();
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 's':
                        e.preventDefault();
                        this.saveProgress();
                        break;
                    case 'p':
                        e.preventDefault();
                        this.downloadPDF();
                        break;
                }
            }
        });

        // Auto-save
        setInterval(() => {
            this.saveProgress();
        }, 30000); // Save every 30 seconds
    }

    // Navigation Methods
    goToStep(step) {
        if (step < 1 || step > this.totalSteps) return;
        
        // Validate current step before proceeding
        if (step > this.currentStep && !this.validateCurrentStep()) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        // Hide current step
        document.getElementById(`step-${this.currentStep}`).classList.remove('active');
        
        // Update step indicators
        document.querySelector(`.step[data-step="${this.currentStep}"]`).classList.remove('active');
        document.querySelector(`.step[data-step="${this.currentStep}"]`).classList.add('completed');
        
        // Show new step
        this.currentStep = step;
        document.getElementById(`step-${this.currentStep}`).classList.add('active');
        document.querySelector(`.step[data-step="${this.currentStep}"]`).classList.add('active');
        
        // Update progress
        this.updateProgress();
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    updateProgress() {
        const progressFill = document.getElementById('progress-fill');
        const progress = (this.currentStep / this.totalSteps) * 100;
        progressFill.style.width = `${progress}%`;
    }

    // Validation
    validateCurrentStep() {
        const currentStepElement = document.getElementById(`step-${this.currentStep}`);
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                field.focus();
                this.showNotification('Please fill in all required fields', 'error');
                return false;
            }
        }
        
        return true;
    }

    // Form Data Collection
    collectFormData() {
        // Personal Information
        this.resumeData.personal = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            location: document.getElementById('location').value,
            jobTitle: document.getElementById('jobTitle').value,
            linkedin: document.getElementById('linkedin').value,
            summary: document.getElementById('summary').value
        };

        // Skills
        const technicalSkills = document.getElementById('technical-skills').value;
        const softSkills = document.getElementById('soft-skills').value;
        
        this.resumeData.skills.technical = technicalSkills ? technicalSkills.split(',').map(s => s.trim()) : [];
        this.resumeData.skills.soft = softSkills ? softSkills.split(',').map(s => s.trim()) : [];

        // Collect dynamic sections
        this.collectEducation();
        this.collectExperience();
        this.collectProjects();
    }

    collectEducation() {
        this.resumeData.education = [];
        const educationItems = document.querySelectorAll('.education-item');
        
        educationItems.forEach(item => {
            const degree = item.querySelector('.degree').value;
            const institution = item.querySelector('.institution').value;
            const startDate = item.querySelector('.edu-start-date').value;
            const endDate = item.querySelector('.edu-end-date').value;
            
            if (degree || institution) {
                this.resumeData.education.push({
                    degree,
                    institution,
                    startDate,
                    endDate
                });
            }
        });
    }

    collectExperience() {
        this.resumeData.experience = [];
        const experienceItems = document.querySelectorAll('.experience-item');
        
        experienceItems.forEach(item => {
            const title = item.querySelector('.exp-title').value;
            const company = item.querySelector('.exp-company').value;
            const description = item.querySelector('.exp-description').value;
            const startDate = item.querySelector('.exp-start-date').value;
            const endDate = item.querySelector('.exp-end-date').value;
            
            if (title || company) {
                this.resumeData.experience.push({
                    title,
                    company,
                    description,
                    startDate,
                    endDate
                });
            }
        });
    }

    collectProjects() {
        this.resumeData.projects = [];
        const projectItems = document.querySelectorAll('.project-item');
        
        projectItems.forEach(item => {
            const name = item.querySelector('.project-name').value;
            const description = item.querySelector('.project-description').value;
            const technologies = item.querySelector('.project-technologies').value;
            
            if (name || description) {
                this.resumeData.projects.push({
                    name,
                    description,
                    technologies
                });
            }
        });
    }

    // Dynamic Section Management
    initializeEmptySections() {
        this.addEducation();
        this.addExperience();
        this.addProject();
    }

    addEducation() {
        const container = document.getElementById('education-container');
        const educationId = Date.now();
        
        const educationItem = document.createElement('div');
        educationItem.className = 'education-item fade-in';
        educationItem.innerHTML = `
            <button type="button" class="remove-btn" onclick="resumeBuilder.removeEducation(${educationId})">
                <i class="fas fa-times"></i>
            </button>
            <div class="form-grid">
                <div class="form-group">
                    <label>Degree/Certificate</label>
                    <input type="text" class="degree" placeholder="Bachelor of Science in Computer Science">
                </div>
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" class="institution" placeholder="University Name">
                </div>
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month" class="edu-start-date">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month" class="edu-end-date">
                </div>
            </div>
        `;
        
        container.appendChild(educationItem);
    }

    addExperience() {
        const container = document.getElementById('experience-container');
        const experienceId = Date.now();
        
        const experienceItem = document.createElement('div');
        experienceItem.className = 'experience-item fade-in';
        experienceItem.innerHTML = `
            <button type="button" class="remove-btn" onclick="resumeBuilder.removeExperience(${experienceId})">
                <i class="fas fa-times"></i>
            </button>
            <div class="form-grid">
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" class="exp-title" placeholder="Software Engineer">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" class="exp-company" placeholder="Tech Company">
                </div>
                <div class="form-group full-width">
                    <label>Description</label>
                    <textarea class="exp-description" rows="3" placeholder="Describe your responsibilities and achievements..."></textarea>
                </div>
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month" class="exp-start-date">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month" class="exp-end-date">
                </div>
            </div>
        `;
        
        container.appendChild(experienceItem);
    }

    addProject() {
        const container = document.getElementById('projects-container');
        const projectId = Date.now();
        
        const projectItem = document.createElement('div');
        projectItem.className = 'project-item fade-in';
        projectItem.innerHTML = `
            <button type="button" class="remove-btn" onclick="resumeBuilder.removeProject(${projectId})">
                <i class="fas fa-times"></i>
            </button>
            <div class="form-grid">
                <div class="form-group">
                    <label>Project Name</label>
                    <input type="text" class="project-name" placeholder="E-commerce Platform">
                </div>
                <div class="form-group">
                    <label>Technologies</label>
                    <input type="text" class="project-technologies" placeholder="React, Node.js, MongoDB">
                </div>
                <div class="form-group full-width">
                    <label>Description</label>
                    <textarea class="project-description" rows="3" placeholder="Describe the project and your role..."></textarea>
                </div>
            </div>
        `;
        
        container.appendChild(projectItem);
    }

    removeEducation(id) {
        const item = event.target.closest('.education-item');
        item.remove();
        this.updatePreview();
    }

    removeExperience(id) {
        const item = event.target.closest('.experience-item');
        item.remove();
        this.updatePreview();
    }

    removeProject(id) {
        const item = event.target.closest('.project-item');
        item.remove();
        this.updatePreview();
    }

    // Preview Generation
    updatePreview() {
        this.collectFormData();
        const previewContent = document.getElementById('preview-content');
        
        switch(this.currentTemplate) {
            case 'modern':
                previewContent.innerHTML = this.generateModernTemplate();
                break;
            case 'professional':
                previewContent.innerHTML = this.generateProfessionalTemplate();
                break;
            case 'minimal':
                previewContent.innerHTML = this.generateMinimalTemplate();
                break;
            case 'creative':
                previewContent.innerHTML = this.generateCreativeTemplate();
                break;
            case 'executive':
                previewContent.innerHTML = this.generateExecutiveTemplate();
                break;
            case 'tech':
                previewContent.innerHTML = this.generateTechTemplate();
                break;
            case 'sales':
                previewContent.innerHTML = this.generateSalesTemplate();
                break;
            case 'academic':
                previewContent.innerHTML = this.generateAcademicTemplate();
                break;
            case 'startup':
                previewContent.innerHTML = this.generateStartupTemplate();
                break;
            case 'consultant':
                previewContent.innerHTML = this.generateConsultantTemplate();
                break;
            case 'designer':
                previewContent.innerHTML = this.generateDesignerTemplate();
                break;
            case 'manager':
                previewContent.innerHTML = this.generateManagerTemplate();
                break;
            case 'developer':
                previewContent.innerHTML = this.generateDeveloperTemplate();
                break;
            case 'marketing':
                previewContent.innerHTML = this.generateMarketingTemplate();
                break;
            case 'healthcare':
                previewContent.innerHTML = this.generateHealthcareTemplate();
                break;
            case 'elegant':
                previewContent.innerHTML = this.generateElegantTemplate();
                break;
            case 'vintage':
                previewContent.innerHTML = this.generateVintageTemplate();
                break;
            case 'royal':
                previewContent.innerHTML = this.generateRoyalTemplate();
                break;
            case 'minimalist-elegant':
                previewContent.innerHTML = this.generateMinimalistElegantTemplate();
                break;
            case 'art-deco':
                previewContent.innerHTML = this.generateArtDecoTemplate();
                break;
            case 'sophisticated':
                previewContent.innerHTML = this.generateSophisticatedTemplate();
                break;
            case 'luxury':
                previewContent.innerHTML = this.generateLuxuryTemplate();
                break;
            case 'prestige':
                previewContent.innerHTML = this.generatePrestigeTemplate();
                break;
            case 'serene-blue':
                previewContent.innerHTML = this.generateSereneBlueTemplate();
                break;
            case 'ats-check':
                this.checkATSPassRate();
                break;
            default:
                previewContent.innerHTML = this.generateModernTemplate();
        }
    }

    generateModernTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'Your Name'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Professional Title'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'email@example.com'} | 
                        ${personal.phone || 'Phone Number'} | 
                        ${personal.location || 'Location'} | 
                        ${personal.linkedin ? `<a href="${personal.linkedin}">LinkedIn</a>` : ''}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">${personal.summary}</div>` : ''}
                </div>
        `;

        // Experience Section
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Professional Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        // Education Section
        if (education.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Education</h2>';
            education.forEach(edu => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${edu.degree}</div>
                                <div class="resume-item-subtitle">${edu.institution}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(edu.startDate, edu.endDate)}</div>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }

        // Skills Section
        if (skills.technical.length > 0 || skills.soft.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Skills</h2>';
            
            if (skills.technical.length > 0) {
                html += '<div class="resume-skills">';
                skills.technical.forEach(skill => {
                    html += `<span class="resume-skill">${skill}</span>`;
                });
                html += '</div>';
            }
            
            if (skills.soft.length > 0) {
                html += '<h3>Soft Skills</h3>';
                html += '<div class="resume-skills">';
                skills.soft.forEach(skill => {
                    html += `<span class="resume-skill">${skill}</span>`;
                });
                html += '</div>';
            }
            
            html += '</div>';
        }

        // Projects Section
        if (projects.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Projects</h2>';
            projects.forEach(project => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-title">${project.name}</div>
                        ${project.technologies ? `<div class="resume-item-subtitle">Technologies: ${project.technologies}</div>` : ''}
                        ${project.description ? `<div class="resume-item-description">${project.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateProfessionalTemplate() {
        // Similar structure but more conservative styling
        return this.generateModernTemplate(); // For now, using same template
    }

    generateMinimalTemplate() {
        // Similar structure but minimal styling
        return this.generateModernTemplate(); // For now, using same template
    }

    generateCreativeTemplate() {
        // Similar structure but creative styling
        return this.generateModernTemplate(); // For now, using same template
    }

    generateExecutiveTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview executive">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'EXECUTIVE LEADER'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'C-Level Executive'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'executive@company.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Global'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary"><strong>EXECUTIVE SUMMARY:</strong> ${personal.summary}</div>` : ''}
                </div>
        `;

        // Leadership Experience
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">EXECUTIVE LEADERSHIP</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description"><strong>KEY ACHIEVEMENTS:</strong> ${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateTechTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview tech">
                <div class="resume-header">
                    <h1 class="resume-name">&lt;${personal.fullName || 'DEVELOPER'}&gt;</h1>
                    <div class="resume-title">${personal.jobTitle || 'Full Stack Developer'}</div>
                    <div class="resume-contact">
                        // ${personal.email || 'dev@tech.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Remote'}
                    </div>
                </div>
        `;

        // Technical Skills
        if (skills.technical.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">// TECH STACK</h2>';
            html += '<div class="resume-skills">';
            skills.technical.forEach(skill => {
                html += `<span class="resume-skill">${skill}</span>`;
            });
            html += '</div>';
            html += '</div>';
        }

        // Projects
        if (projects.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">// PROJECTS</h2>';
            projects.forEach(project => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-title">${project.name}</div>
                        ${project.technologies ? `<div class="resume-item-subtitle">/* Technologies: ${project.technologies} */</div>` : ''}
                        ${project.description ? `<div class="resume-item-description">${project.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateSalesTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview sales">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'SALES CHAMPION'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Sales Executive'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'sales@company.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Sales Territory'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary"> ${personal.summary}</div>` : ''}
                </div>
        `;

        // Sales Performance
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title"> SALES ACHIEVEMENTS</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description"> ${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateAcademicTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview academic">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'ACADEMIC SCHOLAR'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Researcher/Professor'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'academic@university.edu'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'University Campus'}
                    </div>
                </div>
        `;

        // Education First
        if (education.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">EDUCATION</h2>';
            education.forEach(edu => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${edu.degree}</div>
                                <div class="resume-item-subtitle">${edu.institution}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(edu.startDate, edu.endDate)}</div>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateStartupTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview startup">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'STARTUP FOUNDER'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Entrepreneur/Innovator'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'founder@startup.com'} | ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary"> ${personal.summary}</div>` : ''}
                </div>
        `;

        // Projects as Startups
        if (projects.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">VENTURES</h2>';
            projects.forEach(project => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-title">${project.name}</div>
                        ${project.technologies ? `<div class="resume-item-subtitle"> ${project.technologies}</div>` : ''}
                        ${project.description ? `<div class="resume-item-description">${project.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateConsultantTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview consultant">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'CONSULTANT PRO'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Management Consultant'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'consultant@firm.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Global'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary"> ${personal.summary}</div>` : ''}
                </div>
        `;

        html += '</div>';
        return html;
    }

    generateDesignerTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview designer">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'CREATIVE DESIGNER'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'UI/UX Designer'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'designer@creative.com'} | ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary"> ${personal.summary}</div>` : ''}
                </div>
        `;

        html += '</div>';
        return html;
    }

    generateManagerTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview manager">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'MANAGER LEADER'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Team Manager'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'manager@company.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Office Location'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary"> ${personal.summary}</div>` : ''}
                </div>
        `;

        html += '</div>';
        return html;
    }

    generateDeveloperTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview developer">
                <div class="resume-header">
                    <h1 class="resume-name">&gt; ${personal.fullName || 'CODE_MASTER'} &lt;</h1>
                    <div class="resume-title">${personal.jobTitle || 'Senior Developer'}</div>
                    <div class="resume-contact">
                        // ${personal.email || 'dev@code.com'} | // ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                </div>
        `;

        html += '</div>';
        return html;
    }

    generateMarketingTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview marketing">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'MARKETING GENIUS'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Marketing Manager'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'marketing@brand.com'} | ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary"> ${personal.summary}</div>` : ''}
                </div>
        `;

        html += '</div>';
        return html;
    }

    generateHealthcareTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview healthcare">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'HEALTHCARE PRO'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Healthcare Professional'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'health@medical.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Medical Center'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">⚕️ ${personal.summary}</div>` : ''}
                </div>
        `;

        html += '</div>';
        return html;
    }

    generateElegantTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview elegant">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'ELEGANT PROFESSIONAL'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Senior Executive'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'professional@elegant.com'} ◆ ${personal.phone || '+1 (555) 000-0000'} ◆ ${personal.location || 'Metropolitan'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">"${personal.summary}"</div>` : ''}
                </div>
        `;

        // Professional Experience
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Professional Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        // Education
        if (education.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Education</h2>';
            education.forEach(edu => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${edu.degree}</div>
                                <div class="resume-item-subtitle">${edu.institution}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(edu.startDate, edu.endDate)}</div>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }

        // Skills
        if (skills.technical.length > 0 || skills.soft.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Core Competencies</h2>';
            html += '<div class="resume-skills">';
            
            const allSkills = [...skills.technical, ...skills.soft];
            allSkills.forEach(skill => {
                html += `<span class="resume-skill">${skill}</span>`;
            });
            
            html += '</div>';
            html += '</div>';
        }

        // Projects
        if (projects.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Notable Projects</h2>';
            projects.forEach(project => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-title">${project.name}</div>
                        ${project.technologies ? `<div class="resume-item-subtitle">Technologies: ${project.technologies}</div>` : ''}
                        ${project.description ? `<div class="resume-item-description">${project.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    // Additional Elegant Templates
    generateVintageTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview vintage">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'VINTAGE PROFESSIONAL'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Classic Executive'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'vintage@classic.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Classic City'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">${personal.summary}</div>` : ''}
                </div>
        `;

        // Add sections with vintage styling
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Professional Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateRoyalTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview royal">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'ROYAL PROFESSIONAL'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Noble Executive'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'royal@elite.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Royal Estate'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">"${personal.summary}"</div>` : ''}
                </div>
        `;

        // Add sections with royal styling
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Royal Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateMinimalistElegantTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview minimalist-elegant">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'MINIMALIST'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Elegant Professional'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'minimal@elegant.com'} | ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">${personal.summary}</div>` : ''}
                </div>
        `;

        // Add sections with minimalist styling
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateArtDecoTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview art-deco">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'ART DECO'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Glamour Professional'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'artdeco@glamour.com'} | ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">"${personal.summary}"</div>` : ''}
                </div>
        `;

        // Add sections with art deco styling
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Glamour Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateSophisticatedTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview sophisticated">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'SOPHISTICATED'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Noir Professional'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'sophisticated@noir.com'} | ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">${personal.summary}</div>` : ''}
                </div>
        `;

        // Add sections with sophisticated styling
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Noir Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateLuxuryTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview luxury">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'LUXURY'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Gold Professional'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'luxury@gold.com'} | ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">"${personal.summary}"</div>` : ''}
                </div>
        `;

        // Add sections with luxury styling
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Gold Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generatePrestigeTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview prestige">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'PRESTIGE'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Blue Professional'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'prestige@blue.com'} | ${personal.phone || '+1 (555) 000-0000'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">${personal.summary}</div>` : ''}
                </div>
        `;

        // Add sections with prestige styling
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Blue Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    generateSereneBlueTemplate() {
        const { personal, education, experience, skills, projects } = this.resumeData;
        
        let html = `
            <div class="resume-preview serene-blue">
                <div class="resume-header">
                    <h1 class="resume-name">${personal.fullName || 'SERENE PROFESSIONAL'}</h1>
                    <div class="resume-title">${personal.jobTitle || 'Ocean Executive'}</div>
                    <div class="resume-contact">
                        ${personal.email || 'serene@ocean.com'} | ${personal.phone || '+1 (555) 000-0000'} | ${personal.location || 'Coastal City'}
                    </div>
                    ${personal.summary ? `<div class="resume-summary">"${personal.summary}"</div>` : ''}
                </div>
        `;

        // Professional Experience
        if (experience.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Ocean Experience</h2>';
            experience.forEach(exp => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${exp.title}</div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(exp.startDate, exp.endDate)}</div>
                        </div>
                        ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        // Education
        if (education.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Academic Journey</h2>';
            education.forEach(edu => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div>
                                <div class="resume-item-title">${edu.degree}</div>
                                <div class="resume-item-subtitle">${edu.institution}</div>
                            </div>
                            <div class="resume-item-date">${this.formatDateRange(edu.startDate, edu.endDate)}</div>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }

        // Skills
        if (skills.technical.length > 0 || skills.soft.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Ocean Skills</h2>';
            html += '<div class="resume-skills">';
            
            const allSkills = [...skills.technical, ...skills.soft];
            allSkills.forEach(skill => {
                html += `<span class="resume-skill">${skill}</span>`;
            });
            
            html += '</div>';
            html += '</div>';
        }

        // Projects
        if (projects.length > 0) {
            html += '<div class="resume-section">';
            html += '<h2 class="resume-section-title">Wave Projects</h2>';
            projects.forEach(project => {
                html += `
                    <div class="resume-item">
                        <div class="resume-item-title">${project.name}</div>
                        ${project.technologies ? `<div class="resume-item-subtitle">Technologies: ${project.technologies}</div>` : ''}
                        ${project.description ? `<div class="resume-item-description">${project.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    // Utility Methods
    formatDateRange(startDate, endDate) {
        if (!startDate) return '';
        
        const start = new Date(startDate);
        const startStr = start.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
        
        if (!endDate) {
            return `${startStr} - Present`;
        }
        
        const end = new Date(endDate);
        const endStr = end.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
        
        return `${startStr} - ${endStr}`;
    }

    // Completion and Download
    completeResume() {
        this.collectFormData();
        this.showModal();
    }

    showModal() {
        document.getElementById('success-modal').classList.add('active');
    }

    closeModal() {
        document.getElementById('success-modal').classList.remove('active');
    }

    togglePreview() {
        const previewContainer = document.getElementById('preview-container');
        previewContainer.scrollIntoView({ behavior: 'smooth' });
    }

    async downloadPDF() {
        this.collectFormData();
        const previewContent = document.getElementById('preview-content');
        
        const opt = {
            margin: 10,
            filename: `${this.resumeData.personal.fullName || 'resume'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        try {
            await html2pdf().set(opt).from(previewContent).save();
            this.showNotification('PDF downloaded successfully!', 'success');
        } catch (error) {
            console.error('Error generating PDF:', error);
            this.showNotification('Error generating PDF. Please try again.', 'error');
        }
    }

    // Storage Methods
    saveProgress() {
        this.collectFormData();
        localStorage.setItem('resumeData', JSON.stringify(this.resumeData));
        localStorage.setItem('currentStep', this.currentStep.toString());
        localStorage.setItem('currentTemplate', this.currentTemplate);
    }

    loadProgress() {
        const savedData = localStorage.getItem('resumeData');
        const savedStep = localStorage.getItem('currentStep');
        const savedTemplate = localStorage.getItem('currentTemplate');
        
        if (savedData) {
            this.resumeData = JSON.parse(savedData);
            this.populateForm();
        }
        
        if (savedStep) {
            this.currentStep = parseInt(savedStep);
            this.goToStep(this.currentStep);
        }
        
        if (savedTemplate) {
            this.currentTemplate = savedTemplate;
            document.getElementById('template-select').value = savedTemplate;
        }
    }

    populateForm() {
        const { personal, skills } = this.resumeData;
        
        // Populate personal info
        if (personal.fullName) document.getElementById('fullName').value = personal.fullName;
        if (personal.email) document.getElementById('email').value = personal.email;
        if (personal.phone) document.getElementById('phone').value = personal.phone;
        if (personal.location) document.getElementById('location').value = personal.location;
        if (personal.jobTitle) document.getElementById('jobTitle').value = personal.jobTitle;
        if (personal.linkedin) document.getElementById('linkedin').value = personal.linkedin;
        if (personal.summary) document.getElementById('summary').value = personal.summary;
        
        // Populate skills
        if (skills.technical.length > 0) {
            document.getElementById('technical-skills').value = skills.technical.join(', ');
        }
        if (skills.soft.length > 0) {
            document.getElementById('soft-skills').value = skills.soft.join(', ');
        }
        
        // Note: For simplicity, not restoring dynamic sections in this version
    }

    // Notification System
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ResumeBuilderPro();
});
