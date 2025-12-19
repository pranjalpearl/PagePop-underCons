import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";


const FILE_PATH = path.join(process.cwd(), "subscribedEmails.json");

// Load existing emails from file
let subscribedEmails: string[] = [];
if (fs.existsSync(FILE_PATH)) {
  const data = fs.readFileSync(FILE_PATH, "utf-8");
  try {
    subscribedEmails = JSON.parse(data);
  } catch (err) {
    console.error("Error parsing email file:", err);
  }
}


export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 }
      );
    }

   if (!subscribedEmails.includes(email)) {
  subscribedEmails.push(email);

  // Save updated emails to file
  fs.writeFileSync(FILE_PATH, JSON.stringify(subscribedEmails, null, 2), "utf-8");
}


    console.log("SUBSCRIBED EMAILS:", subscribedEmails);

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.ADMIN_EMAIL,
        pass: process.env.ADMIN_EMAIL_PASSWORD,
      },
    });

await transporter.sendMail({
  from: `"Page Pop" <${process.env.ADMIN_EMAIL}>`,
  to:  'info@thepagepop.com',
  subject: "New Launch Notification Signup",
  text: `New signup email: ${email}`,
  html: `
    <div style="
      font-family: Arial, Helvetica, sans-serif;
      background-color: #f4f6f8;
      padding: 30px;
    ">
      <div style="
        max-width: 520px;
        margin: 0 auto;
        background: #ffffff;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 8px 24px rgba(0,0,0,0.08);
      ">
        
        <!-- Header -->
        <div style="
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          padding: 20px;
          text-align: center;
          color: #ffffff;
        ">
          <h2 style="margin: 0; font-size: 22px;">
            🚀 New Launch Signup
          </h2>
          <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.9;">
            Page Pop Notification
          </p>
        </div>

        <!-- Body -->
        <div style="padding: 24px;">
          <p style="
            font-size: 16px;
            color: #111827;
            margin-bottom: 16px;
          ">
            Someone has requested to be notified when <strong>Page Pop</strong> launches.
          </p>

          <div style="
            background: #f9fafb;
            border-left: 4px solid #6366f1;
            padding: 14px 16px;
            border-radius: 6px;
            margin-bottom: 20px;
          ">
            <p style="
              margin: 0;
              font-size: 14px;
              color: #374151;
            ">
              <strong>Email Address:</strong><br />
              <span style="
                font-size: 16px;
                color: #111827;
              ">
                ${email}
              </span>
            </p>
          </div>

          <p style="
            font-size: 14px;
            color: #6b7280;
            margin: 0;
          ">
            You can add this email to your launch notification list.
          </p>
        </div>

        <!-- Footer -->
        <div style="
          background: #f3f4f6;
          padding: 14px;
          text-align: center;
          font-size: 12px;
          color: #6b7280;
        ">
          © 2025 Page Pop LLP · Notification System
        </div>

      </div>
    </div>
  `,
});

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to send email" },
      { status: 500 }
    );
  }
}
