import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const formData = await request.json();

    // Validate environment variables
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const emailHost = process.env.EMAIL_HOST || 'smtp.gmail.com'; // Default to Gmail SMTP
    const emailPort = process.env.EMAIL_PORT ? parseInt(process.env.EMAIL_PORT) : 587; // Default to 587 for TLS

    if (!emailUser || !emailPass) {
      return NextResponse.json(
        { message: 'Email service credentials not configured.' },
        { status: 500 }
      );
    }

    // Create a Nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: emailHost,
      port: emailPort,
      secure: emailPort === 465, // Use `true` for port 465, `false` for other ports
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // Construct email content
    const emailContent = `
      <h2>New Partnership Application</h2>
      <p><strong>Partner Type:</strong> ${formData.partnerType}</p>
      <p><strong>Company Name:</strong> ${formData.companyName}</p>
      <p><strong>Contact Person:</strong> ${formData.contactPerson}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Phone Number:</strong> ${formData.phoneNumber}</p>
      <p><strong>Website/Portfolio URL:</strong> ${formData.websiteUrl || 'N/A'}</p>
      <p><strong>Proposal Description:</strong></p>
      <p>${formData.proposalDescription}</p>
      ${formData.specificInterest ? `<p><strong>Specific Interest:</strong> ${formData.specificInterest}</p>` : ''}
    `;

    // Send the email
    await transporter.sendMail({
      from: emailUser, // Sender address
      to: 'fairgoapp@gmail.com', // Recipient address
      subject: `New FairGo Partnership Inquiry: ${formData.companyName} (${formData.partnerType})`,
      html: emailContent,
    });

    return NextResponse.json({ message: 'Partnership application submitted successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Error sending partnership inquiry email:', error);
    return NextResponse.json(
      { message: 'Failed to submit partnership application.', error: (error as Error).message },
      { status: 500 }
    );
  }
}