import { GOOGLE_CONFIG } from '../config/googleConfig';

// Google OAuth service for real Google account selection
class GoogleAuthService {
  constructor() {
    this.clientId = GOOGLE_CONFIG.clientId;
    this.isLoaded = false;
    this.onSuccess = null;
  }

  // Load Google Identity Services API
  loadGoogleAPI() {
    return new Promise((resolve, reject) => {
      if (this.isLoaded) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.onload = () => {
        this.isLoaded = true;
        resolve();
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  // Initialize Google Identity Services
  async initialize(callback) {
    await this.loadGoogleAPI();
    
    if (window.google && this.clientId) {
      window.google.accounts.id.initialize({
        client_id: this.clientId,
        callback: callback,
        auto_select: false, // Don't auto-select, show account picker
        cancel_on_tap_outside: true
      });
    }
  }

  // Show Google account picker
  prompt() {
    if (window.google && window.google.accounts) {
      window.google.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          console.log('Google account picker was not displayed or skipped');
        }
      });
    }
  }

  // Render Google Sign-In button
  renderButton(elementId, options = {}) {
    if (window.google) {
      window.google.accounts.id.renderButton(
        document.getElementById(elementId),
        {
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'left',
          ...options
        }
      );
    }
  }

  // Set success callback
  setSuccessCallback(callback) {
    this.onSuccess = callback;
  }
}

export default new GoogleAuthService();
