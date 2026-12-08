import { NextRequest, NextResponse } from "next/server";
import { createInquiry, listInquiries } from "@/lib/store";

export async function GET() {
  try {
    const inquiries = await listInquiries();
    return NextResponse.json({ inquiries });
  } catch (error) {
    console.error("Failed to fetch inquiries:", error);
    return NextResponse.json(
      { error: "Unable to load inquiries." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, topic, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const inquiry = await createInquiry({
      name: String(name),
      email: String(email),
      phone: phone ? String(phone) : undefined,
      topic: topic ? String(topic) : "General Consultation",
      message: String(message),
    });

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (error) {
    console.error("Failed to create inquiry:", error);
    return NextResponse.json(
      { error: "Unable to submit message." },
      { status: 500 }
    );
  }
}
