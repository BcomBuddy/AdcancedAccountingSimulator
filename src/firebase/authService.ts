import { 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  sendPasswordResetEmail,
  User,
  AuthError
} from 'firebase/auth';
import { auth } from './config';

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();

export class AuthService {
  /**
   * Sign in with email and password
   */
  static async signInWithEmail(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw this.handleAuthError(error as AuthError);
    }
  }

  /**
   * Sign in with Google
   */
  static async signInWithGoogle(): Promise<User> {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      throw this.handleAuthError(error as AuthError);
    }
  }

  /**
   * Send password reset email
   */
  static async sendPasswordReset(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(auth, email, {
        url: window.location.origin,
        handleCodeInApp: false
      });
    } catch (error) {
      throw this.handleAuthError(error as AuthError);
    }
  }

  /**
   * Sign out the current user
   */
  static async signOut(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error) {
      throw this.handleAuthError(error as AuthError);
    }
  }

  /**
   * Handle Firebase Auth errors and return user-friendly messages
   */
  private static handleAuthError(error: AuthError): Error {
    switch (error.code) {
      case 'auth/user-not-found':
        return new Error('No account found with this email address.');
      case 'auth/wrong-password':
        return new Error('Incorrect password. Please try again.');
      case 'auth/invalid-email':
        return new Error('Please enter a valid email address.');
      case 'auth/user-disabled':
        return new Error('This account has been disabled.');
      case 'auth/too-many-requests':
        return new Error('Too many failed attempts. Please try again later.');
      case 'auth/network-request-failed':
        return new Error('Network error. Please check your connection.');
      case 'auth/popup-closed-by-user':
        return new Error('Sign-in popup was closed. Please try again.');
      case 'auth/cancelled-popup-request':
        return new Error('Sign-in was cancelled. Please try again.');
      case 'auth/popup-blocked':
        return new Error('Popup was blocked by browser. Please allow popups and try again.');
      case 'auth/operation-not-allowed':
        return new Error('This sign-in method is not enabled.');
      case 'auth/account-exists-with-different-credential':
        return new Error('An account already exists with this email using a different sign-in method.');
      case 'auth/invalid-credential':
        return new Error('Invalid credentials. Please check your email and password.');
      case 'auth/email-already-in-use':
        return new Error('This email is already registered. Please use a different email.');
      case 'auth/weak-password':
        return new Error('Password should be at least 6 characters long.');
      case 'auth/requires-recent-login':
        return new Error('Please log in again to perform this action.');
      default:
        return new Error(error.message || 'An unexpected error occurred. Please try again.');
    }
  }
}
