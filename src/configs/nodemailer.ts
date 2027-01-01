import nodemailer from "nodemailer";
import loadSecrets from "./loadSecrets";

const {
  GMAIL_OAUTH_CLIENT_SECRET,
  GMAIL_OAUTH_CLIENT_ID,
  GMAIL_USER,
  GMAIL_REFRESH_TOKEN,
} = loadSecrets();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    type: "OAuth2",
    clientId: GMAIL_OAUTH_CLIENT_ID,
    clientSecret: GMAIL_OAUTH_CLIENT_SECRET,
    user: GMAIL_USER,
    refreshToken: GMAIL_REFRESH_TOKEN,
  },
});

const sendEmail = async (email: string, subject: string, html: string) => {
  const mailOptions = {
    from: GMAIL_USER,
    to: email,
    subject: subject,
    html: html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully!");
  } catch (error) {
    console.error(error);
  }
};

export default sendEmail;
