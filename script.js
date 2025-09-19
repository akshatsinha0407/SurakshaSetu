// SurakshaSetu Safety Platform JavaScript

// Initialize counters and data
let safetyData = {
    daysWithoutLTI: 0,
    millionManHours: 0,
    reports: []
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeCounters();
    setupEventListeners();
    loadSafetyData();
});

// Initialize safety counters with animation
function initializeCounters() {
    // Simulate realistic safety metrics
    const targetDays = 127; // Days without Lost Time Injury
    const targetHours = 2.3; // Million man hours

    animateCounter('days-counter', targetDays, 2000);
    animateCounter('hours-counter', targetHours, 2000, true);

    safetyData.daysWithoutLTI = targetDays;
    safetyData.millionManHours = targetHours;
}

// Animate counter with smooth transition
function animateCounter(elementId, target, duration, isDecimal = false) {
    const element = document.getElementById(elementId);
    const start = 0;
    const increment = target / (duration / 16); // 60 FPS
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (isDecimal) {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Set up event listeners
function setupEventListeners() {
    // Safety form submission
    const safetyForm = document.getElementById('safety-form');
    if (safetyForm) {
        safetyForm.addEventListener('submit', handleSafetyReport);
    }

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // CAPA button functionality
    const capaButton = document.querySelector('.btn-primary');
    if (capaButton) {
        capaButton.addEventListener('click', showCapaModal);
    }
}

// Handle safety report submission
function handleSafetyReport(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const report = {
        id: Date.now(),
        title: e.target.querySelector('input[type="text"]').value,
        description: e.target.querySelector('textarea').value,
        priority: e.target.querySelector('select').value,
        timestamp: new Date().toLocaleString(),
        status: 'submitted'
    };

    // Add to reports array
    safetyData.reports.unshift(report);
    
    // Update recent reports display
    updateRecentReports();
    
    // Show success message
    showNotification('Safety report submitted successfully!', 'success');
    
    // Reset form
    e.target.reset();
}

// Update recent reports display
function updateRecentReports() {
    const reportsContainer = document.getElementById('recent-reports');
    if (!reportsContainer) return;

    if (safetyData.reports.length === 0) {
        reportsContainer.innerHTML = '<li>No reports available</li>';
        return;
    }

    reportsContainer.innerHTML = safetyData.reports
        .slice(0, 5) // Show only last 5 reports
        .map(report => `
            <li>
                <strong>${report.title}</strong> 
                <span class="priority-${report.priority}">[${report.priority?.toUpperCase() || 'NORMAL'}]</span>
                <br>
                <small>${report.timestamp}</small>
            </li>
        `).join('');
}

// Show CAPA modal (placeholder functionality)
function showCapaModal() {
    showNotification('CAPA Management system would open here in a full implementation', 'info');
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Load safety data (placeholder for future API integration)
function loadSafetyData() {
    // In a real application, this would load data from an API
    console.log('SurakshaSetu Safety Platform initialized');
    console.log('Current safety metrics:', safetyData);
}

// Update safety metrics (can be called periodically)
function updateSafetyMetrics() {
    // This could be connected to real-time data sources
    safetyData.daysWithoutLTI++;
    document.getElementById('days-counter').textContent = safetyData.daysWithoutLTI;
}

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        safetyData,
        updateSafetyMetrics,
        handleSafetyReport
    };
}