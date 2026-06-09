import nodemailer from 'nodemailer';
import emailConfig from '../config/email.js';

const sendWelcomeEmail = async (name, email, password) => {
  try {
    if (!emailConfig.senderEmail) {
      console.warn("Email sender not configured. Email sending skipped.");
      return { success: false, message: "Email service not configured" };
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: emailConfig.senderEmail,
        pass: emailConfig.apiKey,
      },
    });

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #4a90e2; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .footer { padding: 20px; text-align: center; font-size: 12px; color: #666; }
          .button { display: inline-block; padding: 10px 20px; background-color: #4a90e2; color: white; text-decoration: none; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to Project Management System</h1>
          </div>
          <div class="content">
            <p>Dear ${name},</p>
            <p>Your account has been successfully created in our Project Management System.</p>
            <p><strong>Your login credentials:</strong></p>
            <ul>
              <li><strong>Email:</strong> ${email}</li>
              <li><strong>Password:</strong> ${password}</li>
            </ul>
            <p>Please log in and change your password immediately for security purposes.</p>
            <p style="text-align: center; margin-top: 30px;">
              <a href="#" class="button">Login to Your Account</a>
            </p>
            <p>If you have any questions, please contact your administrator.</p>
          </div>
          <div class="footer">
            <p>This is an automated email. Please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const textContent = `
      Welcome to Project Management System
      
      Dear ${name},
      
      Your account has been successfully created in our Project Management System.
      
      Your login credentials:
      Email: ${email}
      Password: ${password}
      
      Please log in and change your password immediately for security purposes.
      
      If you have any questions, please contact your administrator.
      
      This is an automated email. Please do not reply.
    `;

    const mailOptions = {
      from: `"${emailConfig.senderName}" <${emailConfig.senderEmail}>`,
      to: email,
      subject: 'Welcome to Project Management System',
      html: htmlContent,
      text: textContent,
    };

    const data = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", data.messageId);
    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, message: error.message };
  }
};

export default { sendWelcomeEmail };
