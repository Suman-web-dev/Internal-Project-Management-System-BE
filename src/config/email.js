import 'dotenv/config';

export default {
  apiKey: process.env.SMTP_API_KEY,
  senderEmail: process.env.SMTP_SENDER_EMAIL,
  senderName: process.env.SMTP_SENDER_NAME || 'Project Management System',
};
