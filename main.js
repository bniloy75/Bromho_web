// Global variables and state management
let currentStep = 1;
let totalSteps = 4;
let selectedTech = new Set();
let architectureComponents = [];
let liveMetricsInterval;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeScrollReveal();
    initializeTypedText();
    initializeParticleBackground();
    initializeSolutionBuilder();
    initializeUseCaseSimulator();
    initializeTechConfigurator();
    initializeLiveDashboard();
    initializeContactForm();
    initializeCounters();
    initializeFAQ();
});

// Scroll reveal animation
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// Typed text animation for hero
function initializeTypedText() {
    const typedElement = document.getElementById('typed-text');
    if (typedElement) {
        new Typed('#typed-text', {
            strings: [
                'Bridge AI Potential',
                'Connect Intelligence',
                'Integrate Solutions',
                'Transform Business'
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Particle background animation
function initializeParticleBackground() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    let particles = [];
    let mouseX = 0;
    let mouseY = 0;

    new p5((p) => {
        p.setup = () => {
            p.createCanvas(window.innerWidth, window.innerHeight, canvas);
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-1, 1),
                    vy: p.random(-1, 1),
                    size: p.random(2, 6),
                    opacity: p.random(0.3, 0.8)
                });
            }
        };

        p.draw = () => {
            p.clear();
            
            // Update and draw particles
            particles.forEach((particle, index) => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Mouse interaction
                let distance = p.dist(mouseX, mouseY, particle.x, particle.y);
                if (distance < 100) {
                    particle.opacity = p.map(distance, 0, 100, 1, 0.3);
                } else {
                    particle.opacity = p.lerp(particle.opacity, 0.5, 0.02);
                }
                
                // Draw particle
                p.fill(6, 182, 212, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
                
                // Draw connections
                particles.forEach((otherParticle, otherIndex) => {
                    if (index !== otherIndex) {
                        let distance = p.dist(particle.x, particle.y, otherParticle.x, otherParticle.y);
                        if (distance < 80) {
                            p.stroke(6, 182, 212, (1 - distance / 80) * 100);
                            p.strokeWeight(1);
                            p.line(particle.x, particle.y, otherParticle.x, otherParticle.y);
                        }
                    }
                });
            });
        };

        p.windowResized = () => {
            p.resizeCanvas(window.innerWidth, window.innerHeight);
        };

        p.mouseMoved = () => {
            mouseX = p.mouseX;
            mouseY = p.mouseY;
        };
    });
}

// Solution builder functionality
function initializeSolutionBuilder() {
    const components = document.querySelectorAll('.component-item');
    const dropZones = document.querySelectorAll('.drop-zone');
    
    if (components.length === 0) return;
    
    components.forEach(component => {
        component.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', component.dataset.component);
            component.style.opacity = '0.5';
        });
        
        component.addEventListener('dragend', () => {
            component.style.opacity = '1';
        });
    });
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });
        
        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });
        
        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            
            const componentType = e.dataTransfer.getData('text/plain');
            const component = createComponentElement(componentType);
            
            zone.innerHTML = '';
            zone.appendChild(component);
            zone.classList.add('occupied');
            
            architectureComponents.push({
                type: componentType,
                position: Array.from(dropZones).indexOf(zone)
            });
        });
    });
}

function createComponentElement(type) {
    const element = document.createElement('div');
    element.className = 'bg-cyan-600 text-white p-4 rounded-lg text-center font-semibold';
    
    const icons = {
        frontend: '📱',
        middleware: '⚡',
        llm: '🧠',
        database: '🗄️',
        api: '🔌',
        cache: '💾'
    };
    
    const names = {
        frontend: 'Frontend App',
        middleware: 'Middleware',
        llm: 'LLM Model',
        database: 'Database',
        api: 'API Gateway',
        cache: 'Cache Layer'
    };
    
    element.innerHTML = `
        <div class="text-2xl mb-2">${icons[type]}</div>
        <div>${names[type]}</div>
    `;
    
    return element;
}

function validateArchitecture() {
    if (architectureComponents.length < 3) {
        alert('Please add at least 3 components to your architecture.');
        return;
    }
    
    // Check if we have frontend, middleware, and backend
    const hasFrontend = architectureComponents.some(c => c.type === 'frontend');
    const hasMiddleware = architectureComponents.some(c => c.type === 'middleware');
    const hasBackend = architectureComponents.some(c => ['database', 'api', 'cache'].includes(c.type));
    
    if (hasFrontend && hasMiddleware && hasBackend) {
        anime({
            targets: '#architecture-canvas',
            scale: [1, 1.05, 1],
            duration: 600,
            easing: 'easeInOutQuad'
        });
        
        setTimeout(() => {
            alert('✅ Architecture validated successfully! This is a well-structured AI integration pattern.');
        }, 300);
    } else {
        alert('❌ Architecture needs improvement. Please include frontend, middleware, and backend components.');
    }
}

function exportArchitecture() {
    if (architectureComponents.length === 0) {
        alert('Please build an architecture first.');
        return;
    }
    
    const architecture = {
        components: architectureComponents,
        timestamp: new Date().toISOString(),
        validation: 'validated'
    };
    
    const blob = new Blob([JSON.stringify(architecture, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-integration-architecture.json';
    a.click();
    URL.revokeObjectURL(url);
}

function clearCanvas() {
    const dropZones = document.querySelectorAll('.drop-zone');
    dropZones.forEach(zone => {
        zone.innerHTML = `<div class="text-slate-400">Drop ${zone.textContent.toLowerCase()}</div>`;
        zone.classList.remove('occupied');
    });
    architectureComponents = [];
}

// Use case simulator
function initializeUseCaseSimulator() {
    const useCaseCards = document.querySelectorAll('.use-case-card');
    
    useCaseCards.forEach(card => {
        card.addEventListener('click', () => {
            useCaseCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            const useCase = card.dataset.case;
            updateSimulator(useCase);
        });
    });
}

function updateSimulator(useCase) {
    const metrics = {
        ecommerce: {
            responseTime: '38ms',
            tokenUsage: '892',
            accuracy: '96.4%',
            throughput: '1,847/min',
            frontend: 'E-commerce Platform'
        },
        healthcare: {
            responseTime: '52ms',
            tokenUsage: '1,456',
            accuracy: '98.7%',
            throughput: '423/min',
            frontend: 'Medical Dashboard'
        },
        fintech: {
            responseTime: '29ms',
            tokenUsage: '723',
            accuracy: '99.1%',
            throughput: '3,291/min',
            frontend: 'Banking System'
        },
        education: {
            responseTime: '67ms',
            tokenUsage: '2,134',
            accuracy: '94.8%',
            throughput: '892/min',
            frontend: 'Learning Platform'
        }
    };
    
    const data = metrics[useCase];
    
    // Animate metric updates
    anime({
        targets: '#response-time',
        innerHTML: [document.getElementById('response-time').innerHTML, data.responseTime],
        duration: 1000,
        round: 1,
        easing: 'easeInOutQuad'
    });
    
    anime({
        targets: '#token-usage',
        innerHTML: [document.getElementById('token-usage').innerHTML, data.tokenUsage],
        duration: 1000,
        round: 1,
        easing: 'easeInOutQuad'
    });
    
    anime({
        targets: '#accuracy',
        innerHTML: [document.getElementById('accuracy').innerHTML, data.accuracy],
        duration: 1000,
        round: 1,
        easing: 'easeInOutQuad'
    });
    
    anime({
        targets: '#throughput',
        innerHTML: [document.getElementById('throughput').innerHTML, data.throughput],
        duration: 1000,
        round: 1,
        easing: 'easeInOutQuad'
    });
    
    // Update frontend label
    document.getElementById('frontend-label').textContent = data.frontend;
}

function simulateLoad() {
    const button = event.target;
    button.disabled = true;
    button.textContent = 'Simulating...';
    
    // Simulate load test
    const loadTestData = {
        responseTime: '156ms',
        tokenUsage: '4,892',
        accuracy: '92.1%',
        throughput: '8,247/min'
    };
    
    setTimeout(() => {
        updateSimulator('ecommerce');
        Object.keys(loadTestData).forEach(key => {
            const element = document.getElementById(key.replace(/([A-Z])/g, '-$1').toLowerCase());
            if (element) {
                anime({
                    targets: element,
                    innerHTML: [element.innerHTML, loadTestData[key]],
                    duration: 1000,
                    round: 1,
                    easing: 'easeInOutQuad'
                });
            }
        });
        
        button.disabled = false;
        button.textContent = 'Simulate Load Test';
        
        setTimeout(() => {
            updateSimulator('ecommerce');
        }, 3000);
    }, 2000);
}

// Technology configurator
function initializeTechConfigurator() {
    const techItems = document.querySelectorAll('.tech-item');
    
    techItems.forEach(item => {
        item.addEventListener('click', () => {
            const tech = item.dataset.tech;
            
            if (selectedTech.has(tech)) {
                selectedTech.delete(tech);
                item.classList.remove('selected');
            } else {
                selectedTech.add(tech);
                item.classList.add('selected');
            }
            
            updateCompatibilityAnalysis();
            updateCostEstimation();
        });
    });
}

function updateCompatibilityAnalysis() {
    const compatibilityGrid = document.getElementById('compatibility-grid');
    if (!compatibilityGrid) return;
    
    const techArray = Array.from(selectedTech);
    
    if (techArray.length === 0) {
        compatibilityGrid.innerHTML = `
            <div class="col-span-3 text-center text-slate-500 py-8">
                Select technologies to see compatibility analysis
            </div>
        `;
        return;
    }
    
    let html = `
        <div class="font-semibold text-slate-700">Component</div>
        <div class="font-semibold text-slate-700">Compatibility</div>
        <div class="font-semibold text-slate-700">Performance</div>
    `;
    
    const compatibilityData = {
        gpt4: { compatibility: 'excellent', performance: 'high' },
        claude: { compatibility: 'excellent', performance: 'high' },
        llama: { compatibility: 'good', performance: 'medium' },
        gemini: { compatibility: 'good', performance: 'medium' },
        pinecone: { compatibility: 'excellent', performance: 'high' },
        weaviate: { compatibility: 'excellent', performance: 'high' },
        pgvector: { compatibility: 'good', performance: 'medium' },
        chroma: { compatibility: 'good', performance: 'medium' },
        langchain: { compatibility: 'excellent', performance: 'high' },
        llamaindex: { compatibility: 'excellent', performance: 'high' },
        fastapi: { compatibility: 'excellent', performance: 'high' },
        nestjs: { compatibility: 'good', performance: 'medium' }
    };
    
    techArray.forEach(tech => {
        const data = compatibilityData[tech] || { compatibility: 'unknown', performance: 'unknown' };
        const compatibilityClass = data.compatibility === 'excellent' ? 'compatible' : 'incompatible';
        const performanceClass = data.performance === 'high' ? 'compatible' : 'incompatible';
        
        html += `
            <div class="text-slate-600">${tech}</div>
            <div class="compatibility-cell ${compatibilityClass}">${data.compatibility}</div>
            <div class="compatibility-cell ${performanceClass}">${data.performance}</div>
        `;
    });
    
    compatibilityGrid.innerHTML = html;
}

function updateCostEstimation() {
    const costs = {
        gpt4: { infra: 500, api: 0.06, maintenance: 200 },
        claude: { infra: 450, api: 0.05, maintenance: 180 },
        llama: { infra: 300, api: 0.02, maintenance: 150 },
        gemini: { infra: 400, api: 0.04, maintenance: 160 },
        pinecone: { infra: 800, api: 0.01, maintenance: 100 },
        weaviate: { infra: 600, api: 0.008, maintenance: 120 },
        pgvector: { infra: 200, api: 0.005, maintenance: 80 },
        chroma: { infra: 150, api: 0.003, maintenance: 60 },
        langchain: { infra: 100, api: 0, maintenance: 50 },
        llamaindex: { infra: 120, api: 0, maintenance: 60 },
        fastapi: { infra: 80, api: 0, maintenance: 40 },
        nestjs: { infra: 90, api: 0, maintenance: 45 }
    };
    
    let totalInfra = 1000; // Base infrastructure cost
    let totalApi = 0;
    let totalMaintenance = 500; // Base maintenance cost
    
    selectedTech.forEach(tech => {
        if (costs[tech]) {
            totalInfra += costs[tech].infra;
            totalApi += costs[tech].api;
            totalMaintenance += costs[tech].maintenance;
        }
    });
    
    document.getElementById('infra-cost').textContent = `$${totalInfra.toLocaleString()}`;
    document.getElementById('api-cost').textContent = `$${totalApi.toFixed(3)}`;
    document.getElementById('maintenance-cost').textContent = `$${totalMaintenance.toLocaleString()}`;
    document.getElementById('total-cost').textContent = `$${(totalInfra + totalMaintenance).toLocaleString()}`;
}

// Live dashboard
function initializeLiveDashboard() {
    const dashboardElement = document.getElementById('performance-dashboard');
    if (!dashboardElement) return;
    
    const chart = echarts.init(dashboardElement);
    
    const option = {
        title: {
            text: 'Real-time Performance Metrics',
            textStyle: {
                color: '#1e293b',
                fontSize: 18,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross'
            }
        },
        legend: {
            data: ['Response Time', 'Throughput', 'Success Rate'],
            bottom: 10
        },
        xAxis: {
            type: 'category',
            data: generateTimeLabels(),
            axisLabel: {
                color: '#64748b'
            }
        },
        yAxis: [
            {
                type: 'value',
                name: 'Response Time (ms)',
                position: 'left',
                axisLabel: {
                    color: '#64748b'
                }
            },
            {
                type: 'value',
                name: 'Requests/min',
                position: 'right',
                axisLabel: {
                    color: '#64748b'
                }
            }
        ],
        series: [
            {
                name: 'Response Time',
                type: 'line',
                yAxisIndex: 0,
                data: generateRandomData(20, 30, 80),
                smooth: true,
                lineStyle: {
                    color: '#06b6d4',
                    width: 3
                },
                areaStyle: {
                    color: 'rgba(6, 182, 212, 0.1)'
                }
            },
            {
                name: 'Throughput',
                type: 'line',
                yAxisIndex: 1,
                data: generateRandomData(20, 2000, 4000),
                smooth: true,
                lineStyle: {
                    color: '#f59e0b',
                    width: 3
                }
            },
            {
                name: 'Success Rate',
                type: 'line',
                data: generateRandomData(20, 95, 100),
                smooth: true,
                lineStyle: {
                    color: '#10b981',
                    width: 3
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // Update data every 5 seconds
    liveMetricsInterval = setInterval(() => {
        option.xAxis.data = generateTimeLabels();
        option.series[0].data = generateRandomData(20, 30, 80);
        option.series[1].data = generateRandomData(20, 2000, 4000);
        option.series[2].data = generateRandomData(20, 95, 100);
        chart.setOption(option);
        
        // Update live metrics
        updateLiveMetrics();
    }, 5000);
    
    // Handle window resize
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function generateTimeLabels() {
    const labels = [];
    const now = new Date();
    for (let i = 19; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60000);
        labels.push(time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    }
    return labels;
}

function generateRandomData(count, min, max) {
    const data = [];
    for (let i = 0; i < count; i++) {
        data.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return data;
}

function updateLiveMetrics() {
    const metrics = {
        responseTime: Math.floor(Math.random() * 20) + 35 + 'ms',
        throughput: Math.floor(Math.random() * 1000) + 2500 + '/min',
        successRate: (Math.random() * 2 + 98).toFixed(1) + '%',
        activeUsers: Math.floor(Math.random() * 500) + 1000
    };
    
    Object.keys(metrics).forEach(key => {
        const element = document.getElementById('live-' + key.replace(/([A-Z])/g, '-$1').toLowerCase());
        if (element) {
            anime({
                targets: element,
                innerHTML: [element.innerHTML, metrics[key]],
                duration: 1000,
                round: 1,
                easing: 'easeInOutQuad'
            });
        }
    });
}

// Contact form functionality
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', handleFormSubmit);
}

function nextStep() {
    if (currentStep < totalSteps) {
        // Validate current step
        if (!validateStep(currentStep)) {
            return;
        }
        
        // Hide current step
        document.getElementById(`step-${currentStep}`).classList.remove('active');
        
        // Show next step
        currentStep++;
        document.getElementById(`step-${currentStep}`).classList.add('active');
        
        // Update progress
        updateProgress();
        
        // Show/hide navigation buttons
        updateNavigationButtons();
        
        // Update cost calculator
        updateCostCalculator();
    }
}

function previousStep() {
    if (currentStep > 1) {
        // Hide current step
        document.getElementById(`step-${currentStep}`).classList.remove('active');
        
        // Show previous step
        currentStep--;
        document.getElementById(`step-${currentStep}`).classList.add('active');
        
        // Update progress
        updateProgress();
        
        // Show/hide navigation buttons
        updateNavigationButtons();
    }
}

function validateStep(step) {
    const stepElement = document.getElementById(`step-${step}`);
    const requiredFields = stepElement.querySelectorAll('[required]');
    
    for (let field of requiredFields) {
        if (!field.value.trim()) {
            field.focus();
            field.style.borderColor = '#ef4444';
            setTimeout(() => {
                field.style.borderColor = '#e2e8f0';
            }, 3000);
            return false;
        }
    }
    
    // Special validation for step 2 (project type checkboxes)
    if (step === 2) {
        const checkedBoxes = stepElement.querySelectorAll('input[name="project-type"]:checked');
        if (checkedBoxes.length === 0) {
            alert('Please select at least one project type.');
            return false;
        }
    }
    
    return true;
}

function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const currentStepElement = document.getElementById('current-step');
    const progressText = document.getElementById('progress-text');
    
    const progressPercentage = (currentStep / totalSteps) * 100;
    progressFill.style.width = progressPercentage + '%';
    currentStepElement.textContent = currentStep;
    
    const stepTexts = ['Basic Information', 'Project Type', 'Requirements', 'Contact Preferences'];
    progressText.textContent = stepTexts[currentStep - 1];
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    // Show/hide previous button
    prevBtn.style.display = currentStep > 1 ? 'block' : 'none';
    
    // Show/hide next/submit buttons
    if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

function toggleCheckbox(item) {
    const checkbox = item.querySelector('input[type="checkbox"]');
    checkbox.checked = !checkbox.checked;
    
    if (checkbox.checked) {
        item.classList.add('selected');
    } else {
        item.classList.remove('selected');
    }
    
    updateCostCalculator();
}

function updateCostCalculator() {
    const checkedBoxes = document.querySelectorAll('input[name="project-type"]:checked');
    const timeline = document.getElementById('timeline')?.value || '';
    
    let baseCost = 10000;
    let addonCost = 0;
    
    // Add costs based on project types
    checkedBoxes.forEach(box => {
        switch (box.value) {
            case 'chatbot':
                addonCost += 5000;
                break;
            case 'analytics':
                addonCost += 8000;
                document.getElementById('analytics-cost').textContent = '$8,000';
                break;
            case 'document':
                addonCost += 6000;
                break;
            case 'recommendation':
                addonCost += 10000;
                break;
            case 'automation':
                addonCost += 7000;
                break;
        }
    });
    
    // Add rush delivery cost
    if (timeline === 'asap') {
        addonCost += Math.floor(baseCost * 0.25);
        document.getElementById('rush-cost').textContent = '$' + Math.floor(baseCost * 0.25).toLocaleString();
    }
    
    const total = baseCost + addonCost;
    document.getElementById('total-estimate').textContent = '$' + total.toLocaleString();
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Simulate form submission
    setTimeout(() => {
        // Hide form and show success message
        document.getElementById('contact-form').style.display = 'none';
        document.getElementById('success-message').style.display = 'block';
        
        // Reset form after delay
        setTimeout(() => {
            resetForm();
        }, 5000);
    }, 2000);
}

function resetForm() {
    currentStep = 1;
    document.getElementById('contact-form').reset();
    document.getElementById('contact-form').style.display = 'block';
    document.getElementById('success-message').style.display = 'none';
    
    // Reset steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step-1').classList.add('active');
    
    // Reset checkboxes
    document.querySelectorAll('.checkbox-item').forEach(item => {
        item.classList.remove('selected');
        const checkbox = item.querySelector('input[type="checkbox"]');
        if (checkbox) checkbox.checked = false;
    });
    
    updateProgress();
    updateNavigationButtons();
    
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
}

function requestQuote() {
    alert('Quote request submitted! Our team will contact you within 24 hours with a detailed proposal.');
}

function startLiveChat() {
    alert('Live chat feature coming soon! Please use the contact form or email us at hello@bromho.ai');
}

// Counter animations
function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.count);
                
                anime({
                    targets: counter,
                    innerHTML: [0, target],
                    duration: 2000,
                    round: 1,
                    easing: 'easeInOutQuad',
                    update: function(anim) {
                        const value = Math.round(anim.animatables[0].target.innerHTML);
                        counter.innerHTML = target > 100 ? value.toLocaleString() : value;
                        if (counter.dataset.count.includes('%')) {
                            counter.innerHTML += '%';
                        } else if (counter.dataset.count.includes('+')) {
                            counter.innerHTML += '+';
                        }
                    }
                });
                
                observer.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// FAQ functionality
function initializeFAQ() {
    // FAQ is handled by toggleFAQ function
}

function toggleFAQ(item) {
    const isActive = item.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        item.classList.add('active');
    }
}

// Utility functions
function scrollToSolutions() {
    const solutionsSection = document.getElementById('solution-builder');
    if (solutionsSection) {
        solutionsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function openSolutionBuilder() {
    const solutionsSection = document.getElementById('solution-builder');
    if (solutionsSection) {
        solutionsSection.scrollIntoView({ behavior: 'smooth' });
        
        // Highlight the builder
        setTimeout(() => {
            const builder = document.querySelector('.solution-builder');
            if (builder) {
                anime({
                    targets: builder,
                    scale: [1, 1.02, 1],
                    duration: 800,
                    easing: 'easeInOutQuad'
                });
            }
        }, 500);
    }
}

function showTeamModal(member) {
    const teamMembers = {
        sarah: {
            name: 'Dr. Sarah Chen',
            role: 'Chief Technology Officer',
            bio: 'Dr. Sarah Chen holds a PhD in AI Systems from MIT and has over 15 years of experience in distributed systems and machine learning architecture. She previously led AI infrastructure teams at Google and Microsoft, and has published over 40 papers in top-tier conferences. At Bromho AI, Sarah oversees our technical strategy and ensures our middleware solutions meet the highest standards of performance and reliability.',
            expertise: ['Distributed Systems', 'Machine Learning', 'Cloud Architecture', 'Team Leadership']
        },
        michael: {
            name: 'Michael Rodriguez',
            role: 'Lead Integration Engineer',
            bio: 'Michael Rodriguez is an expert in middleware architecture and API design with over 12 years of experience. He previously served as a senior engineer at Google Cloud and Microsoft Azure, where he designed and implemented large-scale integration solutions. Michael leads our engineering team in building robust, scalable middleware that connects applications with AI models seamlessly.',
            expertise: ['API Design', 'Microservices', 'Cloud Platforms', 'System Integration']
        },
        priya: {
            name: 'Dr. Priya Patel',
            role: 'AI Research Director',
            bio: 'Dr. Priya Patel is a leading researcher in LLM optimization and prompt engineering. She has published over 30 papers in top-tier AI conferences and holds multiple patents in natural language processing. Priya leads our research efforts in improving AI model performance and developing innovative integration techniques that make AI more accessible and effective for businesses.',
            expertise: ['LLM Optimization', 'NLP Research', 'Prompt Engineering', 'AI Ethics']
        }
    };
    
    const memberData = teamMembers[member];
    if (memberData) {
        alert(`${memberData.name}\n\n${memberData.role}\n\n${memberData.bio}\n\nExpertise: ${memberData.expertise.join(', ')}`);
    }
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (liveMetricsInterval) {
        clearInterval(liveMetricsInterval);
    }
});

// Smooth scrolling for navigation links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const menu = document.querySelector('.mobile-menu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(() => {
    // Handle scroll-based animations here if needed
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);