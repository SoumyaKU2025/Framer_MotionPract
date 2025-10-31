const nodemailer = require("nodemailer");
const { pool1 } = require("../dbConfig/connect");
require("dotenv").config();

let transporter = nodemailer.createTransport({
    host: "email-smtp.ap-south-1.amazonaws.com",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tks: {
      ciphers: "SSLv3",
    },
  });
  transporter.verify().then(console.log).catch(console.error);

  const errorNotification = (error) => {
    transporter
      .sendMail({
        to: "siddesh.dr@ahanit.com",
        from: "noreply@ahana.co.in",
        subject: "Error! Server Restarted.",
        html: `${error}`,
      })
      .then(() => {
        console.log("Mail sent Successfully");
      })
      .catch((e) => {
        console.log("err is", e);
      });
  };

// const getAdminDetails = async () => {
//   try {
//     const [admins] = await innovationPool.query(
//       "SELECT emp_id FROM innovation_role WHERE designation='Admin' AND status=1"
//     );
    
//     const empIds = admins.map(a => a.emp_id);
//     const [emails] = await masterPool.query(
//       "SELECT emp_email, emp_name FROM emp WHERE emp_id IN (?) AND emp_email IS NOT NULL",
//       [empIds]
//     );
    
//     return emails.map(e => ({ email: e.emp_email, name: e.emp_name }));
    
//   } catch (error) {
//     console.error('Failed to get admin emails:', error);
//     return [];
//   }
// };

  const innovationsUpdatemail = (emp_email, empName) => {
    // Return if transporter is not configured
    if (!transporter) {
      console.error("Mail transporter is not configured.");
      return;
    }
  
    transporter
      .sendMail({
        to: emp_email,
        cc: "A2ICorepanel@ahanait.com",
        from: "noreply@ahanait.com",
        subject: "Your Innovation Idea is Registered",
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <p>Hello <span style="font-weight: bold;">${empName}</span>,</p>
    
            <p>
              Thank you for submitting your creative idea. Your idea has been successfully recorded.
            </p>
    
            <p>
              You will hear back from us regarding the next steps. Keep Innovating.
            </p>
    
            <p>Best regards,<br>A2I Team</p>
             <div style="margin-bottom: 10px;">
              <img src="cid:ahanaLogo" alt="Ahana Logo" style="width: 100px;">
            </div>
            <p style="color: #555;">
              <b>Note</b>: <em>This is a system-generated email. Please do not reply to this email.
            </p>
          </div>
        `,
        attachments: [
          {
            filename: 'ahanaLogo02.png', // Provide the logo file name
            path: "../Backend/images/ahanaLogo02.png", // Update this path with the actual logo file path on your server
            cid: 'ahanaLogo', // Same CID used in the img src attribute
          },
        ],
      })
      .then(() => {
        console.log("Mail sent successfully");
      })
      .catch((error) => {
        console.error("Error sending mail:", error);
      });
  };
  
  const automationCreationMail = (emp_email, empName) => {
    // Return if transporter is not configured
    if (!transporter) {
      console.error("Mail transporter is not configured.");
      return;
    }

    transporter
      .sendMail({
        to: emp_email,
        cc: "A2ICorepanel@ahanait.com",
        from: "noreply@ahanait.com",
        subject: "Automation Request Acknowledged",
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
              <p>Hello <span style="font-weight: bold;">${empName}</span>,</p>
      
              <p>
                We've received your request through the Request Automation/AI Module. Thank you for helping us identify opportunities to improve efficiency and reduce manual effort. 
                You will hear back from us regarding the next steps.
              </p>
      
              <p>Best regards,<br>A2I Team</p>
              <div style="margin-bottom: 10px;">
                <img src="cid:ahanaLogo" alt="Ahana Logo" style="width: 100px;">
              </div>
              <p style="color: #555;">
                <b>Note</b>: <em>This is a system-generated email. Please do not reply to this email.
              </p>
            </div>
          `,
        attachments: [
          {
            filename: 'ahanaLogo02.png', // Provide the logo file name
            path: "../Backend/images/ahanaLogo02.png", // Update this path with the actual logo file path on your server
            cid: 'ahanaLogo', // Same CID used in the img src attribute
          },
        ],
      })
      .then(() => {
        console.log("Mail sent successfully");
      })
      .catch((error) => {
        console.error("Error sending mail:", error);
      });
  };

  const enthusiastCreationMail = (emp_email, empName) => {
    // Return if transporter is not configured
    if (!transporter) {
      console.error("Mail transporter is not configured.");
      return;
    }

    transporter
      .sendMail({
        to: emp_email,
        cc: "A2ICorepanel@ahanait.com",
        from: "noreply@ahanait.com",
        subject: "AI Enthusiast Request Received!",
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
              <p>Hello <span style="font-weight: bold;">${empName}</span>,</p>
      
              <p>
                Thank you for your interest! Your registration request as an AI Enthusiast has been successfully recorded.
                We look forward to collaborating with you to drive our AI culture forward! 
              </p>
      
              <p>
                You will hear back from us regarding the next steps.
              </p>
      
              <p>Best regards,<br>A2I Team</p>
              <div style="margin-bottom: 10px;">
                <img src="cid:ahanaLogo" alt="Ahana Logo" style="width: 100px;">
              </div>
              <p style="color: #555;">
                <b>Note</b>: <em>This is a system-generated email. Please do not reply to this email.
              </p>
            </div>
          `,
        attachments: [
          {
            filename: 'ahanaLogo02.png', // Provide the logo file name
            path: "../Backend/images/ahanaLogo02.png", // Update this path with the actual logo file path on your server
            cid: 'ahanaLogo', // Same CID used in the img src attribute
          },
        ],
      })
      .then(() => {
        console.log("Mail sent successfully");
      })
      .catch((error) => {
        console.error("Error sending mail:", error);
      });
  };
  
  module.exports = {
    errorNotification,
    innovationsUpdatemail,
    automationCreationMail,
    enthusiastCreationMail
  }