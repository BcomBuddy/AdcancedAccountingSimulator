// Email configuration for better deliverability
export const emailConfig = {
  // This will be used in Firebase Console to configure email templates
  actionCodeSettings: {
    // URL to redirect to after password reset
    url: window.location.origin,
    // Whether to handle the code in the app
    handleCodeInApp: false,
  },
  
  // Email template configuration (set in Firebase Console)
  emailTemplates: {
    // Subject line for password reset emails
    subject: 'Reset your Advanced Accounting Simulator password',
    
    // Sender name (configured in Firebase Console)
    senderName: 'Advanced Accounting Simulator Support',
    
    // Sender email (configured in Firebase Console)
    senderEmail: 'no-reply@bcombuddy.com',
    
    // Email content template (configured in Firebase Console)
    // This is just for reference - actual template is set in Firebase Console
    template: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Reset Your Password</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">Advanced Accounting Simulator</h1>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #333; margin-top: 0;">Password Reset Request</h2>
          
          <p>Hello,</p>
          
          <p>We received a request to reset your password for your Advanced Accounting Simulator account.</p>
          
          <p>Click the button below to reset your password:</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="{{actionLink}}" style="background: #667eea; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">Reset Password</a>
          </div>
          
          <p>If the button doesn't work, copy and paste this link into your browser:</p>
          <p style="word-break: break-all; color: #667eea;">{{actionLink}}</p>
          
          <p><strong>Important:</strong></p>
          <ul>
            <li>This link will expire in 1 hour for security reasons</li>
            <li>If you didn't request this password reset, please ignore this email</li>
            <li>Your password won't change until you create a new one</li>
          </ul>
          
          <p>If you're having trouble, please contact our support team.</p>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          
          <p style="font-size: 12px; color: #666;">
            This email was sent from Advanced Accounting Simulator Support.<br>
            If you have any questions, please contact us.
          </p>
        </div>
      </body>
      </html>
    `
  }
};

// Instructions for Firebase Console configuration
export const firebaseConsoleInstructions = `
To improve email deliverability, configure the following in your Firebase Console:

1. Go to Authentication > Templates
2. Select "Password reset" template
3. Configure:
   - Subject: "Reset your Advanced Accounting Simulator password"
   - Sender name: "Advanced Accounting Simulator Support"
   - Sender email: "no-reply@bcombuddy.com" (or your domain)
   - Customize the email template with your branding

4. For better deliverability:
   - Set up SPF, DKIM, and DMARC records for your domain
   - Use a dedicated subdomain for transactional emails
   - Consider using Firebase Extensions for advanced email features
`;
