// modules/auth.js
'use strict';

window.App = window.App || {};

window.App.Auth = (function() {
    const API_BASE_URL = (window.CONFIG && window.CONFIG.API_BASE) ? window.CONFIG.API_BASE : 'http://localhost:8000/api/v1';

    return {
        /**
         * Fetch current session/user. Returns { session, user, error }
         */
        getCurrentUser: async function() {
            const token = localStorage.getItem('access_token');
            if (!token) return { error: 'No token', session: null, user: null };

            try {
                const response = await fetch(`${API_BASE_URL}/auth/me`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!response.ok) {
                    localStorage.removeItem('access_token');
                    return { error: 'Invalid token', session: null, user: null };
                }
                const user = await response.json();
                // Map flat structure to Supabase structure for backwards compatibility
                user.user_metadata = {
                    full_name: user.full_name,
                    phone: user.phone,
                    address_line: user.address_line,
                    city: user.city,
                    state: user.state,
                    pincode: user.pincode,
                    country: user.country
                };
                // Fallback for created_at if missing
                user.created_at = user.created_at || new Date().toISOString();
                
                return { session: { user }, user, error: null };
            } catch (err) {
                return { error: err, session: null, user: null };
            }
        },

        /**
         * Protect a route. Redirects if not logged in.
         * @param {string} redirectUrl - where to send guest users
         */
        requireAuth: async function(redirectUrl = 'login.html') {
            const { user, error } = await this.getCurrentUser();
            if (error || !user) {
                window.location.replace(redirectUrl);
                return null;
            }
            return user;
        },

        /**
         * Protect a guest route (e.g. login). Redirects if ALREADY logged in.
         * @param {string} redirectUrl - where to send logged-in users
         */
        requireGuest: async function(redirectUrl = 'account.html') {
            const { user } = await this.getCurrentUser();
            if (user) {
                window.location.replace(redirectUrl);
                return null;
            }
            return true;
        },

        logout: async function(redirectUrl = 'index.html') {
            localStorage.removeItem('access_token');
            if (redirectUrl) {
                window.location.replace(redirectUrl);
            }
        }
    };
})();
