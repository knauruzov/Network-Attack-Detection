// ============================================
// Navigation & Mobile Menu
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');

// Toggle mobile menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// Smooth Scrolling
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Tabs Functionality
// ============================================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// ============================================
// Image Modal
// ============================================
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.querySelector('.modal-close');

// Open modal when clicking on visualization cards
document.querySelectorAll('.viz-card').forEach(card => {
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        const caption = card.querySelector('.viz-info h4').textContent;
        
        modal.style.display = 'block';
        modalImg.src = img.src;
        modalCaption.textContent = caption;
        
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
    });
});

// Close modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside the image
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ============================================
// Scroll to Top Button
// ============================================
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// Intersection Observer for Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.problem-card, .model-card, .viz-card, .finding-card, .attack-card, .conclusion-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// Counter Animation for Stats
// ============================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format the number
        if (element.textContent.includes('K')) {
            element.textContent = Math.floor(current / 1000) + 'K+';
        } else if (element.textContent.includes('%')) {
            element.textContent = current.toFixed(1) + '%';
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const text = entry.target.textContent;
            
            if (text.includes('K+')) {
                animateCounter(entry.target, 125000);
            } else if (text.includes('%')) {
                const value = parseFloat(text);
                animateCounter(entry.target, value);
            } else {
                const value = parseInt(text);
                if (!isNaN(value)) {
                    animateCounter(entry.target, value);
                }
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    statsObserver.observe(stat);
});

// ============================================
// Progress Bar Animation
// ============================================
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target.querySelector('.perf-fill');
            if (fill && !fill.classList.contains('animated')) {
                fill.classList.add('animated');
                const width = fill.style.width;
                fill.style.width = '0';
                setTimeout(() => {
                    fill.style.width = width;
                }, 100);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.perf-bar').forEach(bar => {
    progressObserver.observe(bar);
});

// ============================================
// Lazy Loading for Images
// ============================================
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ============================================
// Table Responsive Wrapper
// ============================================
document.querySelectorAll('.performance-table-wrapper').forEach(wrapper => {
    if (wrapper.scrollWidth > wrapper.clientWidth) {
        wrapper.style.overflowX = 'auto';
        wrapper.style.WebkitOverflowScrolling = 'touch';
    }
});

// ============================================
// Active Navigation Link Highlighting
// ============================================
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.classList.remove('active');
            });
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// ============================================
// Tooltip Functionality (if needed)
// ============================================
document.querySelectorAll('[data-tooltip]').forEach(element => {
    element.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = e.target.getAttribute('data-tooltip');
        document.body.appendChild(tooltip);
        
        const rect = e.target.getBoundingClientRect();
        tooltip.style.position = 'absolute';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    });
    
    element.addEventListener('mouseleave', () => {
        document.querySelectorAll('.tooltip').forEach(t => t.remove());
    });
});

// ============================================
// Print Functionality
// ============================================
function optimizeForPrint() {
    window.print();
}

// ============================================
// Copy Code Snippets
// ============================================
document.querySelectorAll('.model-params code').forEach(code => {
    code.style.cursor = 'pointer';
    code.title = 'Click to copy';
    
    code.addEventListener('click', () => {
        const text = code.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = code.textContent;
            code.textContent = 'Copied!';
            setTimeout(() => {
                code.textContent = originalText;
            }, 1500);
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    });
});

// ============================================
// Performance Monitoring
// ============================================
window.addEventListener('load', () => {
    // Log page load time
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`%cPage Load Time: ${(loadTime / 1000).toFixed(2)}s`, 'color: #667eea; font-weight: bold; font-size: 14px;');
    
    // Add loaded class to body for any CSS animations
    document.body.classList.add('loaded');
});

// ============================================
// Easter Egg - Konami Code
// ============================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ============================================
// Analytics Event Tracking (if needed)
// ============================================
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('Button', 'Click', btn.textContent.trim());
    });
});

// Track visualization views
document.querySelectorAll('.viz-card').forEach(card => {
    card.addEventListener('click', () => {
        const vizName = card.getAttribute('data-viz');
        trackEvent('Visualization', 'View', vizName);
    });
});

// ============================================
// Dark Mode Toggle (optional feature)
// ============================================
function initDarkMode() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 998;
        display: none;
    `;
    
    // Uncomment to enable dark mode toggle
    // document.body.appendChild(darkModeToggle);
    
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = darkModeToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.className = 'fas fa-sun';
            localStorage.setItem('darkMode', 'enabled');
        } else {
            icon.className = 'fas fa-moon';
            localStorage.setItem('darkMode', 'disabled');
        }
    });
    
    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.querySelector('i').className = 'fas fa-sun';
    }
}

// Uncomment to enable dark mode
// initDarkMode();

// ============================================
// Console Welcome Message
// ============================================
console.log('%c👋 Welcome to Network Attack Detection System!', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cML Course Project | Built with ❤️', 'color: #764ba2; font-size: 14px;');
console.log('%cInterested in the code? Check out the GitHub repository!', 'color: #4a5568; font-size: 12px;');

// ============================================
// How Models Work - Model Switching
// ============================================
const modelTabBtns = document.querySelectorAll('.model-tab-btn');
const modelExplanations = document.querySelectorAll('.model-explanation');

modelTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const modelName = btn.getAttribute('data-model');
        
        // Remove active class from all buttons and explanations
        modelTabBtns.forEach(b => b.classList.remove('active'));
        modelExplanations.forEach(exp => exp.classList.remove('active'));
        
        // Add active class to clicked button and corresponding explanation
        btn.classList.add('active');
        document.getElementById(modelName).classList.add('active');
        
        // Track event
        trackEvent('Model', 'View', modelName);
    });
});

// ============================================
// Chart.js Interactive Charts
// ============================================

// Wait for Chart.js to load
window.addEventListener('load', () => {
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js not loaded');
        return;
    }

    // Chart.js default configuration
    Chart.defaults.color = '#fff';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 12;

    // Common chart options
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    padding: 15,
                    usePointStyle: true,
                    font: {
                        size: 13,
                        weight: '600'
                    }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 15,
                cornerRadius: 8,
                titleFont: {
                    size: 14,
                    weight: 'bold'
                },
                bodyFont: {
                    size: 13
                },
                bodySpacing: 6
            }
        }
    };

    // Color schemes
    const colors = {
        primary: 'rgba(102, 126, 234, 0.8)',
        success: 'rgba(16, 185, 129, 0.8)',
        warning: 'rgba(245, 158, 11, 0.8)',
        danger: 'rgba(239, 68, 68, 0.8)',
        info: 'rgba(59, 130, 246, 0.8)',
        purple: 'rgba(139, 92, 246, 0.8)'
    };

    // Random Forest Performance Chart
    const rfChart = document.getElementById('rfPerformanceChart');
    if (rfChart) {
        new Chart(rfChart, {
            type: 'radar',
            data: {
                labels: ['Accuracy', 'Precision', 'Recall', 'F1-Score', 'AUC'],
                datasets: [{
                    label: 'Random Forest',
                    data: [99.24, 99.18, 99.31, 99.24, 99.85],
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderColor: colors.success,
                    borderWidth: 3,
                    pointBackgroundColor: colors.success,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    r: {
                        min: 85,
                        max: 100,
                        ticks: {
                            stepSize: 5,
                            backdropColor: 'transparent'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            font: {
                                size: 13,
                                weight: '600'
                            }
                        }
                    }
                }
            }
        });
    }

    // Gradient Boosting Performance Chart
    const gbChart = document.getElementById('gbPerformanceChart');
    if (gbChart) {
        new Chart(gbChart, {
            type: 'radar',
            data: {
                labels: ['Accuracy', 'Precision', 'Recall', 'F1-Score', 'AUC'],
                datasets: [{
                    label: 'Gradient Boosting',
                    data: [98.87, 98.76, 99.02, 98.89, 99.78],
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderColor: colors.primary,
                    borderWidth: 3,
                    pointBackgroundColor: colors.primary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    r: {
                        min: 85,
                        max: 100,
                        ticks: {
                            stepSize: 5,
                            backdropColor: 'transparent'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            font: {
                                size: 13,
                                weight: '600'
                            }
                        }
                    }
                }
            }
        });
    }

    // Decision Tree Performance Chart
    const dtChart = document.getElementById('dtPerformanceChart');
    if (dtChart) {
        new Chart(dtChart, {
            type: 'radar',
            data: {
                labels: ['Accuracy', 'Precision', 'Recall', 'F1-Score', 'AUC'],
                datasets: [{
                    label: 'Decision Tree',
                    data: [96.45, 96.12, 96.89, 96.50, 96.45],
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderColor: colors.info,
                    borderWidth: 3,
                    pointBackgroundColor: colors.info,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    r: {
                        min: 85,
                        max: 100,
                        ticks: {
                            stepSize: 5,
                            backdropColor: 'transparent'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            font: {
                                size: 13,
                                weight: '600'
                            }
                        }
                    }
                }
            }
        });
    }

    // Logistic Regression Performance Chart
    const lrChart = document.getElementById('lrPerformanceChart');
    if (lrChart) {
        new Chart(lrChart, {
            type: 'radar',
            data: {
                labels: ['Accuracy', 'Precision', 'Recall', 'F1-Score', 'AUC'],
                datasets: [{
                    label: 'Logistic Regression',
                    data: [95.23, 94.87, 95.67, 95.27, 98.21],
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                    borderColor: colors.warning,
                    borderWidth: 3,
                    pointBackgroundColor: colors.warning,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    r: {
                        min: 85,
                        max: 100,
                        ticks: {
                            stepSize: 5,
                            backdropColor: 'transparent'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            font: {
                                size: 13,
                                weight: '600'
                            }
                        }
                    }
                }
            }
        });
    }

    // Naive Bayes Performance Chart
    const nbChart = document.getElementById('nbPerformanceChart');
    if (nbChart) {
        new Chart(nbChart, {
            type: 'radar',
            data: {
                labels: ['Accuracy', 'Precision', 'Recall', 'F1-Score'],
                datasets: [{
                    label: 'Naive Bayes',
                    data: [89.34, 87.92, 91.45, 89.65],
                    backgroundColor: 'rgba(139, 92, 246, 0.2)',
                    borderColor: colors.purple,
                    borderWidth: 3,
                    pointBackgroundColor: colors.purple,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    r: {
                        min: 75,
                        max: 100,
                        ticks: {
                            stepSize: 5,
                            backdropColor: 'transparent'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            font: {
                                size: 13,
                                weight: '600'
                            }
                        }
                    }
                }
            }
        });
    }

    // Accuracy vs Training Time Chart
    const accVsTimeChart = document.getElementById('accuracyVsTimeChart');
    if (accVsTimeChart) {
        new Chart(accVsTimeChart, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Random Forest',
                    data: [{x: 45.2, y: 99.24}],
                    backgroundColor: colors.success,
                    borderColor: colors.success,
                    pointRadius: 10,
                    pointHoverRadius: 12
                }, {
                    label: 'Gradient Boosting',
                    data: [{x: 128.6, y: 98.87}],
                    backgroundColor: colors.primary,
                    borderColor: colors.primary,
                    pointRadius: 10,
                    pointHoverRadius: 12
                }, {
                    label: 'Decision Tree',
                    data: [{x: 3.8, y: 96.45}],
                    backgroundColor: colors.info,
                    borderColor: colors.info,
                    pointRadius: 10,
                    pointHoverRadius: 12
                }, {
                    label: 'Logistic Regression',
                    data: [{x: 12.4, y: 95.23}],
                    backgroundColor: colors.warning,
                    borderColor: colors.warning,
                    pointRadius: 10,
                    pointHoverRadius: 12
                }, {
                    label: 'Naive Bayes',
                    data: [{x: 2.1, y: 89.34}],
                    backgroundColor: colors.purple,
                    borderColor: colors.purple,
                    pointRadius: 10,
                    pointHoverRadius: 12
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    x: {
                        type: 'logarithmic',
                        title: {
                            display: true,
                            text: 'Training Time (seconds, log scale)',
                            font: {
                                size: 14,
                                weight: 'bold'
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                return value.toFixed(1) + 's';
                            }
                        }
                    },
                    y: {
                        min: 85,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Accuracy (%)',
                            font: {
                                size: 14,
                                weight: 'bold'
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + 
                                       context.parsed.y.toFixed(2) + '% accuracy in ' +
                                       context.parsed.x.toFixed(1) + 's';
                            }
                        }
                    }
                }
            }
        });
    }

    // All Metrics Comparison Chart
    const allMetricsChart = document.getElementById('allMetricsChart');
    if (allMetricsChart) {
        new Chart(allMetricsChart, {
            type: 'bar',
            data: {
                labels: ['Random Forest', 'Gradient Boosting', 'Decision Tree', 'Logistic Regression', 'Naive Bayes'],
                datasets: [{
                    label: 'Accuracy',
                    data: [99.24, 98.87, 96.45, 95.23, 89.34],
                    backgroundColor: colors.success,
                    borderWidth: 0
                }, {
                    label: 'Precision',
                    data: [99.18, 98.76, 96.12, 94.87, 87.92],
                    backgroundColor: colors.primary,
                    borderWidth: 0
                }, {
                    label: 'Recall',
                    data: [99.31, 99.02, 96.89, 95.67, 91.45],
                    backgroundColor: colors.warning,
                    borderWidth: 0
                }, {
                    label: 'F1-Score',
                    data: [99.24, 98.89, 96.50, 95.27, 89.65],
                    backgroundColor: colors.danger,
                    borderWidth: 0
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        min: 80,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Score (%)',
                            font: {
                                size: 14,
                                weight: 'bold'
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.y.toFixed(2) + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    console.log('📊 Interactive charts initialized successfully!');
});

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Website initialized successfully!');
    
    // Set initial active nav link
    setActiveNavLink();
    
    // Add any additional initialization code here
});
