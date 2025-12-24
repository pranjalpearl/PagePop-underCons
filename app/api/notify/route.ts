import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const FILE_PATH = path.join(process.cwd(), "subscribedEmails.json");

// Load existing emails from file
let subscribedEmails: string[] = [];
if (fs.existsSync(FILE_PATH)) {
  try {
    const data = fs.readFileSync(FILE_PATH, "utf-8");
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

    // Add only if not already present
    if (!subscribedEmails.includes(email)) {
      subscribedEmails.push(email);

      // Save updated emails to file
      fs.writeFileSync(
        FILE_PATH,
        JSON.stringify(subscribedEmails, null, 2),
        "utf-8"
      );
    }

    console.log("SUBSCRIBED EMAILS:", subscribedEmails);

    return NextResponse.json(
      { message: "Email saved successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to save email" },
      { status: 500 }
    );
  }
}
