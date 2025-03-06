import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    const msg = {
      to: "rotaract@spit.ac.in", // Receiver's email
      from: "vivekagangwani@gmail.com", // Your verified sender email
      subject: `New Contact Form Submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `<p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Message:</strong> ${message}</p>`,
    };

    await sgMail.send(msg);
    return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("SendGrid Error:", error);
    return NextResponse.json({ message: "Email sending failed!" }, { status: 500 });
  }
}
