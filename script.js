// Wedding Invitation Website - JavaScript

// Modal Functions
function openVideoSlide() {
    document.getElementById('videoModal').style.display = 'block';
}

function openMusicAlbum() {
    document.getElementById('musicModal').style.display = 'block';
}

function showAttention() {
    document.getElementById('attentionModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Template Selection - Redirect to detail page
function selectTemplate(templateId) {
    console.log('Selected template:', templateId);
    // Redirect to invitation detail page
    window.location.href = `invitation-detail.html?template=${templateId}`;
}

// Music Player Functions
let currentAudio = null;
let isPlaying = false;

document.querySelectorAll('.btn-play').forEach(button => {
    button.addEventListener('click', function() {
        const musicItem = this.parentElement;
        const songName = musicItem.querySelector('span').textContent;
        
        // Toggle play/pause
        if (isPlaying && currentAudio === this) {
            this.innerHTML = '<i class="fas fa-play"></i>';
            isPlaying = false;
            currentAudio = null;
        } else {
            // Stop other playing songs
            document.querySelectorAll('.btn-play').forEach(btn => {
                btn.innerHTML = '<i class="fas fa-play"></i>';
            });
            
            this.innerHTML = '<i class="fas fa-pause"></i>';
            isPlaying = true;
            currentAudio = this;
            
            // Show notification
            showNotification('Đang phát: ' + songName);
        }
    });
});

// Notification Function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #8B1538, #6B0F2A);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 2000;
        animation: slideInRight 0.3s ease;
    `;
    notification.innerHTML = `
        <i class="fas fa-info-circle"></i> ${message}
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth Scroll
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

// Intersection Observer for Animation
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

// Observe elements
document.querySelectorAll('.template-card, .feature-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Header Scroll Effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
        header.style.padding = '15px 0';
    } else {
        header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        header.style.padding = '20px 0';
    }
    
    lastScroll = currentScroll;
});

// Template Preview Hover Effect
document.querySelectorAll('.template-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.querySelector('.phone-mockup').style.transform = 'scale(1.05)';
        this.querySelector('.phone-mockup').style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.querySelector('.phone-mockup').style.transform = 'scale(1)';
    });
});

// Console Welcome Message
console.log('%c💌 KIM NGỌC WEDDING INVITATION 💌', 'color: #8B1538; font-size: 20px; font-weight: bold;');
console.log('%cChào mừng bạn đến với website thiệp cưới online!', 'color: #333; font-size: 14px;');
console.log('%cLiên hệ: 090x.xxx.xxx', 'color: #666; font-size: 12px;');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Website loaded successfully!');
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Service Worker Registration (for PWA support in future)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment below to enable PWA
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}
