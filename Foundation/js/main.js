/**
 * PROB N TECH — BRAND IDENTITY KIT
 * Interactive JavaScript Functionality
 */

// ========================================
// NAVIGATION FUNCTIONALITY
// ========================================

/**
 * Toggle mobile navigation
 */
function toggleNav() {
    const nav = document.getElementById('nav');
    const toggle = document.querySelector('.mobile-nav-toggle');
    
    if (nav) {
        nav.classList.toggle('open');
        
        // Update toggle button icon
        if (toggle) {
            const isOpen = nav.classList.contains('open');
            toggle.innerHTML = isOpen 
                ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                     <line x1="18" y1="6" x2="6" y2="18"></line>
                     <line x1="6" y1="6" x2="18" y2="18"></line>
                   </svg>`
                : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                     <line x1="3" y1="6" x2="21" y2="6"></line>
                     <line x1="3" y1="12" x2="21" y2="12"></line>
                     <line x1="3" y1="18" x2="21" y2="18"></line>
                   </svg>`;
        }
    }
}

/**
 * Close mobile navigation when clicking outside
 */
document.addEventListener('click', (e) => {
    const nav = document.getElementById('nav');
    const toggle = document.querySelector('.mobile-nav-toggle');
    
    if (nav && nav.classList.contains('open')) {
        if (!nav.contains(e.target) && !toggle.contains(e.target)) {
            nav.classList.remove('open');
            toggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                 <line x1="3" y1="6" x2="21" y2="6"></line>
                 <line x1="3" y1="12" x2="21" y2="12"></line>
                 <line x1="3" y1="18" x2="21" y2="18"></line>
               </svg>`;
        }
    }
});

/**
 * Close mobile navigation when clicking a nav link
 */
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const nav = document.getElementById('nav');
        const toggle = document.querySelector('.mobile-nav-toggle');
        
        if (window.innerWidth <= 1024 && nav) {
            nav.classList.remove('open');
            if (toggle) {
                toggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                     <line x1="3" y1="6" x2="21" y2="6"></line>
                     <line x1="3" y1="12" x2="21" y2="12"></line>
                     <line x1="3" y1="18" x2="21" y2="18"></line>
                   </svg>`;
            }
        }
    });
});

// ========================================
// ACTIVE SECTION HIGHLIGHTING
// ========================================

/**
 * Update active navigation link based on scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Throttle scroll events for performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(updateActiveNavLink);
});

// ========================================
// COPY TO CLIPBOARD FUNCTIONALITY
// ========================================

/**
 * Copy color code to clipboard when clicking on color swatches
 */
function initColorCopy() {
    const colorCodes = document.querySelectorAll('.color-value-code, .tint-swatch span, .neutral-swatch span');
    
    colorCodes.forEach(code => {
        code.style.cursor = 'pointer';
        code.title = 'Click to copy';
        
        code.addEventListener('click', async () => {
            const text = code.textContent.trim();
            
            try {
                await navigator.clipboard.writeText(text);
                showToast(`Copied: ${text}`);
            } catch (err) {
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showToast(`Copied: ${text}`);
            }
        });
    });
}

/**
 * Show toast notification
 */
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create new toast
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #212529;
        color: #ffffff;
        padding: 12px 24px;
        border-radius: 8px;
        font-family: 'Inter', sans-serif;
        font-size: 0.9rem;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        opacity: 0;
        transform: translateY(10px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    });
    
    // Remove toast after delay
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

/**
 * Initialize scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.story-card, .value-item, .voice-card, .application-card, .logo-box, .color-card'
    );
    
    // Add initial state
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animation
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

// ========================================
// SMOOTH SCROLL WITH OFFSET
// ========================================

/**
 * Handle smooth scrolling with offset for fixed header
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// LOGO DOWNLOAD FUNCTIONALITY
// ========================================

/**
 * Initialize logo download buttons (if needed in future)
 */
function initLogoDownload() {
    const logoBoxes = document.querySelectorAll('.logo-box');
    
    logoBoxes.forEach(box => {
        box.style.cursor = 'pointer';
        
        box.addEventListener('click', () => {
            const svg = box.querySelector('svg');
            if (svg) {
                downloadSVG(svg, 'probntech-logo.svg');
            }
        });
    });
}

/**
 * Download SVG element as file
 */
function downloadSVG(svgElement, filename) {
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showToast('Logo downloaded!');
}

// ========================================
// COLOR CONTRAST CHECKER
// ========================================

/**
 * Calculate relative luminance
 */
function getLuminance(hex) {
    const rgb = hexToRgb(hex);
    const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Convert hex to RGB
 */
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

/**
 * Calculate contrast ratio between two colors
 */
function getContrastRatio(color1, color2) {
    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);
    return (lighter + 0.05) / (darker + 0.05);
}

// ========================================
// KEYBOARD NAVIGATION
// ========================================

/**
 * Initialize keyboard navigation support
 */
function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        // ESC key closes mobile nav
        if (e.key === 'Escape') {
            const nav = document.getElementById('nav');
            if (nav && nav.classList.contains('open')) {
                toggleNav();
            }
        }
    });
}

// ========================================
// PRINT STYLES HELPER
// ========================================

/**
 * Prepare document for printing
 */
function preparePrint() {
    const nav = document.getElementById('nav');
    if (nav) {
        nav.classList.remove('open');
    }
}

window.addEventListener('beforeprint', preparePrint);

// ========================================
// INITIALIZATION
// ========================================

/**
 * Initialize all functionality when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    initColorCopy();
    initScrollAnimations();
    initSmoothScroll();
    initKeyboardNav();
    updateActiveNavLink();
    
    // Log brand colors for developer reference
    console.log('%cProb N Tech Brand Colors', 'font-size: 16px; font-weight: bold; color: #0a5ab3;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━', 'color: #dee2e6;');
    console.log('%c● Primary Blue: #0a5ab3', 'color: #0a5ab3; font-weight: bold;');
    console.log('%c● Primary Orange: #ED6E1D', 'color: #ED6E1D; font-weight: bold;');
    console.log('%c● Secondary Green: #69B531', 'color: #69B531; font-weight: bold;');
    console.log('%c● Secondary Yellow: #FABC09', 'color: #FABC09; font-weight: bold;');
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Debounce function for performance optimization
 */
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

/**
 * Throttle function for scroll events
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export functions for global access
window.ProbNTech = {
    toggleNav,
    showToast,
    getContrastRatio,
    hexToRgb
};
