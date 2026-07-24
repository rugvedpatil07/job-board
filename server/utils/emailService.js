const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // Use Ethereal for testing, or real credentials in production
  let transporter;
  
  if (process.env.NODE_ENV === 'production') {
    transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE, // e.g., SendGrid
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  } else {
    // Ethereal Email for dev
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  }

  const mailOptions = {
    from: 'Job Board <noreply@jobboard.com>',
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html,
  };

  const info = await transporter.sendMail(mailOptions);
  
  if (process.env.NODE_ENV !== 'production') {
    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  }
};

module.exports = sendEmail;
