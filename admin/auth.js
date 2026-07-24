// Authentication Module for Wedding Invitation Admin
// Simple localStorage-based authentication

const Auth = {
    // Default credentials (should be changed in production)
    DEFAULT_CREDENTIALS: {
        username: 'admin',
        password: 'admin123'
    },

    // Session key for localStorage
    SESSION_KEY: 'wedding_admin_session',

    /**
     * Initialize auth - check if already logged in
     */
    init() {
        // Check if on login page
        if (window.location.pathname.includes('login.html')) {
            // If already logged in, redirect to index.html
            if (this.isLoggedIn()) {
                window.location.href = '../index.html';
            }
            this.setupLoginForm();
        }
        // Check if on protected page
        else if (this.isProtectedPage()) {
            if (!this.isLoggedIn()) {
                window.location.href = 'login.html';
            }
        }
    },

    /**
     * Setup login form handler
     */
    setupLoginForm() {
        const form = document.getElementById('loginForm');
        const errorMessage = document.getElementById('errorMessage');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;

                if (this.login(username, password)) {
                    // Show success message
                    errorMessage.style.background = '#efe';
                    errorMessage.style.color = '#3c3';
                    errorMessage.textContent = 'Đăng nhập thành công! Đang chuyển...';
                    errorMessage.classList.add('show');
                    
                    setTimeout(() => {
                        window.location.href = '../index.html';
                    }, 1000);
                } else {
                    errorMessage.style.background = '#fee';
                    errorMessage.style.color = '#c33';
                    errorMessage.textContent = 'Sai username hoặc password!';
                    errorMessage.classList.add('show');
                }
            });
        }
    },

    /**
     * Login with username and password
     */
    login(username, password) {
        if (username === this.DEFAULT_CREDENTIALS.username && 
            password === this.DEFAULT_CREDENTIALS.password) {
            
            // Create session
            const session = {
                loggedIn: true,
                username: username,
                loginTime: new Date().toISOString(),
                expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
            };

            localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
            return true;
        }
        return false;
    },

    /**
     * Logout current session
     */
    logout() {
        localStorage.removeItem(this.SESSION_KEY);
        window.location.href = 'login.html';
    },

    /**
     * Check if user is logged in
     */
    isLoggedIn() {
        const session = localStorage.getItem(this.SESSION_KEY);
        if (!session) return false;

        try {
            const sessionData = JSON.parse(session);
            
            // Check if session is expired
            if (new Date(sessionData.expires) < new Date()) {
                this.logout();
                return false;
            }

            return sessionData.loggedIn === true;
        } catch (e) {
            return false;
        }
    },

    /**
     * Get current user info
     */
    getCurrentUser() {
        const session = localStorage.getItem(this.SESSION_KEY);
        if (!session) return null;

        try {
            return JSON.parse(session);
        } catch (e) {
            return null;
        }
    },

    /**
     * Check if current page is protected
     */
    isProtectedPage() {
        const protectedPages = ['dashboard.html', 'editor.html', 'slideshow.html'];
        const currentPage = window.location.pathname.split('/').pop();
        return protectedPages.includes(currentPage);
    },

    /**
     * Get admin panel HTML with logout button
     */
    getAdminPanelHTML() {
        const user = this.getCurrentUser();
        if (!user) return '';

        return `
            <div id="adminPanel" style="position: fixed; top: 20px; right: 20px; z-index: 9999;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                            padding: 15px 20px; 
                            border-radius: 10px; 
                            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                            display: flex;
                            align-items: center;
                            gap: 15px;">
                    <span style="color: white; font-size: 14px; font-weight: 500;">
                        👤 ${user.username}
                    </span>
                    <a href="admin/dashboard.html" style="color: white; text-decoration: none; 
                                font-size: 13px; padding: 8px 12px; background: rgba(255,255,255,0.2); 
                                border-radius: 6px;">
                        ⚙️ Dashboard
                    </a>
                    <button onclick="Auth.logout()" style="color: white; text-decoration: none; 
                                font-size: 13px; padding: 8px 12px; background: rgba(255,255,255,0.2); 
                                border-radius: 6px; border: none; cursor: pointer;">
                        🚪 Logout
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Show admin panel on page
     */
    showAdminPanel() {
        if (this.isLoggedIn()) {
            document.body.insertAdjacentHTML('beforeend', this.getAdminPanelHTML());
        }
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Auth.init());
} else {
    Auth.init();
}
