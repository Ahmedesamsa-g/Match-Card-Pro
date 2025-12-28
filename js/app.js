/**
 * MatchCard Pro - Main App Logic
 */

// Load translations
document.write('<script src="js/lang.js"><\/script>');

const App = {
    lang: 'en',

    init: () => {
        App.loadLang();
        App.checkAuth();
        // Wait for Translations to load if needed, but since it's sync document.write, it should be fine.
        // In production modules this would be import.
        setTimeout(() => {
            App.translate();
            App.renderUI();
        }, 50);
    },

    loadLang: () => {
        const savedLang = localStorage.getItem('mcp_lang') || 'en';
        App.lang = savedLang;
        document.documentElement.setAttribute('lang', savedLang);
        document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    },

    toggleLang: () => {
        const newLang = App.lang === 'en' ? 'ar' : 'en';
        localStorage.setItem('mcp_lang', newLang);
        window.location.reload();
    },

    translate: () => {
        if (typeof Translations === 'undefined') return;
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (Translations[App.lang] && Translations[App.lang][key]) {
                el.textContent = Translations[App.lang][key];
            }
        });
    },

    checkAuth: () => {
        const user = Storage.getUser();
        const path = window.location.pathname;
        const isPublic = path.includes('index.html') || path.includes('auth.html') || path.endsWith('/');

        if (!user && !isPublic) {
            window.location.href = 'auth.html';
        } else if (user && path.includes('auth.html')) {
            window.location.href = 'dashboard.html';
        }
    },

    formatDate: (timestamp) => {
        return new Date(timestamp).toLocaleDateString(App.lang === 'ar' ? 'ar-EG' : 'en-US', {
            year: 'numeric', month: 'short', day: 'numeric'
        });
    },

    renderUI: () => {
        // Determine which page we are on and run specific logic
        const path = window.location.pathname;
        if (path.includes('dashboard.html')) Dashboard.init();
        if (path.includes('request.html')) RequestPage.init();
        if (path.includes('gallery.html')) GalleryPage.init();
        if (path.includes('auth.html')) AuthPage.init();
    }
};

// Simple event bus for page-specific initialization
const Dashboard = { init: () => { } };
const RequestPage = { init: () => { } };
const GalleryPage = { init: () => { } };
const AuthPage = { init: () => { } };

document.addEventListener('DOMContentLoaded', App.init);
