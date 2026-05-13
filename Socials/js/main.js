/**
 * PROB N TECH — DIGITAL PRESENCE GUIDE
 * Interactive JavaScript Functionality
 * ==========================================
 */

(function() {
    'use strict';

    // ==========================================
    // CONFIGURATION
    // ==========================================
    const CONFIG = {
        // Brand Colors (reference)
        colors: {
            blue: '#0a5ab3',
            orange: '#ED6E1D',
            green: '#69B531',
            yellow: '#FABC09'
        },
        // Animation durations
        animationDuration: 300,
        // Toast display duration
        toastDuration: 2500,
        // Scroll offset for navigation
        scrollOffset: 80
    };

    // ==========================================
    // UTILITY FUNCTIONS
    // ==========================================
    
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

    // ==========================================
    // COPY TO CLIPBOARD
    // ==========================================
    
    /**
     * Copy text to clipboard and show toast notification
     */
    async function copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            showToast(`Copied: ${text}`);
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.left = '-9999px';
            document.body.appendChild(textarea);
            textarea.select();
            
            try {
                document.execCommand('copy');
                showToast(`Copied: ${text}`);
                return true;
            } catch (e) {
                showToast('Failed to copy', 'error');
                return false;
            } finally {
                document.body.removeChild(textarea);
            }
        }
    }

    /**
     * Initialize copy functionality for color codes
     */
    function initCopyColorCodes() {
        const colorCodes = document.querySelectorAll('.color-value-code, .color-strip-item span:not(.label), [data-copy]');
        
        colorCodes.forEach(element => {
            element.style.cursor = 'pointer';
            element.setAttribute('title', 'Click to copy');
            
            element.addEventListener('click', function(e) {
                e.preventDefault();
                const textToCopy = this.dataset.copy || this.textContent.trim();
                copyToClipboard(textToCopy);
            });
        });
    }

    // ==========================================
    // TOAST NOTIFICATIONS
    // ==========================================
    
    /**
     * Show toast notification
     */
    function showToast(message, type = 'success') {
        // Remove existing toast
        const existingToast = document.querySelector('.toast-notification');
        if (existingToast) {
            existingToast.remove();
        }

        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast-notification toast-${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${type === 'success' ? '✓' : '✕'}</span>
            <span class="toast-message">${message}</span>
        `;

        // Apply styles
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            background: type === 'success' ? '#0a5ab3' : '#EF4444',
            color: '#FFFFFF',
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            fontWeight: '500',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
            zIndex: '10000',
            opacity: '0',
            transform: 'translateY(20px)',
            transition: 'all 0.3s ease'
        });

        document.body.appendChild(toast);

        // Animate in
        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        });

        // Remove after delay
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, CONFIG.toastDuration);
    }

    // ==========================================
    // NAVIGATION
    // ==========================================
    
    /**
     * Update active navigation link based on scroll position
     */
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('.section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        const scrollPosition = window.scrollY + CONFIG.scrollOffset + 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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

    /**
     * Initialize smooth scrolling for navigation links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const targetPosition = targetElement.offsetTop - CONFIG.scrollOffset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ==========================================
    // SCROLL ANIMATIONS
    // ==========================================
    
    /**
     * Initialize scroll-triggered animations using Intersection Observer
     */
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.color-card, .bg-card, .text-demo-card, .logo-card, .social-card, .quick-ref-card, .do-dont-item'
        );
        
        // Set initial state
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });
        
        // Create observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 50);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -30px 0px'
        });
        
        animatedElements.forEach(el => observer.observe(el));
    }

    // ==========================================
    // COLOR CONTRAST CALCULATOR
    // ==========================================
    
    /**
     * Convert hex color to RGB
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
     * Calculate relative luminance
     */
    function getLuminance(hex) {
        const rgb = hexToRgb(hex);
        if (!rgb) return 0;
        
        const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
            c = c / 255;
            return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });
        
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    /**
     * Calculate contrast ratio between two colors
     */
    function getContrastRatio(color1, color2) {
        const lum1 = getLuminance(color1);
        const lum2 = getLuminance(color2);
        const lighter = Math.max(lum1, lum2);
        const darker = Math.min(lum1, lum2);
        return ((lighter + 0.05) / (darker + 0.05)).toFixed(2);
    }

    /**
     * Check WCAG compliance level
     */
    function getWCAGLevel(ratio) {
        if (ratio >= 7) return { level: 'AAA', class: 'pass', text: 'AAA ✓' };
        if (ratio >= 4.5) return { level: 'AA', class: 'pass', text: 'AA ✓' };
        if (ratio >= 3) return { level: 'AA Large', class: 'large-only', text: 'AA Large' };
        return { level: 'Fail', class: 'fail', text: 'Fail ✕' };
    }

    // ==========================================
    // INTERACTIVE COLOR TOOLS
    // ==========================================
    
    /**
     * Initialize interactive contrast checker
     */
    function initContrastChecker() {
        const checker = document.getElementById('contrast-checker');
        if (!checker) return;
        
        const fgInput = checker.querySelector('#fg-color');
        const bgInput = checker.querySelector('#bg-color');
        const resultDisplay = checker.querySelector('.contrast-result');
        
        if (!fgInput || !bgInput || !resultDisplay) return;
        
        function updateContrast() {
            const fg = fgInput.value;
            const bg = bgInput.value;
            const ratio = getContrastRatio(fg, bg);
            const wcag = getWCAGLevel(ratio);
            
            resultDisplay.innerHTML = `
                <div class="contrast-ratio">${ratio}:1</div>
                <div class="contrast-level ${wcag.class}">${wcag.text}</div>
            `;
        }
        
        fgInput.addEventListener('input', updateContrast);
        bgInput.addEventListener('input', updateContrast);
        updateContrast();
    }

    // ==========================================
    // KEYBOARD NAVIGATION
    // ==========================================
    
    /**
     * Initialize keyboard navigation support
     */
    function initKeyboardNav() {
        document.addEventListener('keydown', (e) => {
            // Press '/' to scroll to top
            if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
                const activeElement = document.activeElement;
                if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }
            
            // Press 'Escape' to close any open modals/menus
            if (e.key === 'Escape') {
                // Future: close modals
            }
        });
    }

    // ==========================================
    // PRINT PREPARATION
    // ==========================================
    
    /**
     * Prepare document for printing
     */
    function preparePrint() {
        // Ensure all animated elements are visible
        document.querySelectorAll('[style*="opacity: 0"]').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }

    window.addEventListener('beforeprint', preparePrint);

    // ==========================================
    // CONSOLE BRANDING
    // ==========================================
    
    /**
     * Display brand info in console for developers
     */
    function logBrandInfo() {
        const styles = {
            title: 'font-size: 20px; font-weight: bold; color: #0a5ab3;',
            subtitle: 'font-size: 12px; color: #737373;',
            color: 'font-size: 12px; font-weight: bold;',
            blue: 'color: #0a5ab3;',
            orange: 'color: #ED6E1D;',
            green: 'color: #69B531;',
            yellow: 'color: #FABC09;'
        };
        
        console.log('%cProb N Tech', styles.title);
        console.log('%cDigital Presence Guide', styles.subtitle);
        console.log('%c─────────────────────────', styles.subtitle);
        console.log('%c● Primary Blue:   #0a5ab3', `${styles.color} ${styles.blue}`);
        console.log('%c● Primary Orange: #ED6E1D', `${styles.color} ${styles.orange}`);
        console.log('%c● Secondary Green: #69B531', `${styles.color} ${styles.green}`);
        console.log('%c● Secondary Yellow: #FABC09', `${styles.color} ${styles.yellow}`);
    }

    // ==========================================
    // EXPORT FUNCTIONALITY
    // ==========================================
    
    /**
     * Generate CSS variables for export
     */
    function generateCSSExport() {
        return `/* Prob N Tech Brand Colors */
:root {
    /* Primary */
    --pnt-blue: #0a5ab3;
    --pnt-orange: #ED6E1D;
    
    /* Secondary */
    --pnt-green: #69B531;
    --pnt-yellow: #FABC09;
    
    /* Typography */
    --font-display: 'Plus Jakarta Sans', sans-serif;
    --font-body: 'Inter', sans-serif;
}`;
    }

    /**
     * Generate Tailwind config for export
     */
    function generateTailwindExport() {
        return `// tailwind.config.js
module.exports = {
    theme: {
        extend: {
            colors: {
                'pnt-blue': '#0a5ab3',
                'pnt-orange': '#ED6E1D',
                'pnt-green': '#69B531',
                'pnt-yellow': '#FABC09',
            },
            fontFamily: {
                'display': ['Plus Jakarta Sans', 'sans-serif'],
                'body': ['Inter', 'sans-serif'],
            }
        }
    }
}`;
    }

    /**
     * Initialize export buttons
     */
    function initExportButtons() {
        const cssExportBtn = document.getElementById('export-css');
        const tailwindExportBtn = document.getElementById('export-tailwind');
        
        if (cssExportBtn) {
            cssExportBtn.addEventListener('click', () => {
                copyToClipboard(generateCSSExport());
            });
        }
        
        if (tailwindExportBtn) {
            tailwindExportBtn.addEventListener('click', () => {
                copyToClipboard(generateTailwindExport());
            });
        }
    }

    // ==========================================
    // INITIALIZATION
    // ==========================================
    
    /**
     * Initialize all functionality when DOM is ready
     */
    function init() {
        // Core functionality
        initCopyColorCodes();
        initSmoothScroll();
        initKeyboardNav();
        initExportButtons();
        
        // Visual enhancements
        initScrollAnimations();
        
        // Interactive tools
        initContrastChecker();
        
        // Navigation
        updateActiveNavLink();
        window.addEventListener('scroll', throttle(updateActiveNavLink, 100));
        
        // Console branding
        logBrandInfo();
        
        console.log('%c✓ Digital Presence Guide initialized', 'color: #22C55E;');
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ==========================================
    // PUBLIC API
    // ==========================================
    
    window.ProbNTech = {
        // Utilities
        copyToClipboard,
        showToast,
        
        // Color tools
        hexToRgb,
        getContrastRatio,
        getWCAGLevel,
        
        // Exports
        generateCSSExport,
        generateTailwindExport,
        
        // Config
        config: CONFIG
    };

})();
