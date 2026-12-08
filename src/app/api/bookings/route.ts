import { NextRequest, NextResponse } from "next/server";
import { createBooking, listBookings } from "@/lib/store";

export async function GET(request: NextRequest) {
  try {
    const bookings = await listBookings();
    const status = request.nextUrl.searchParams.get("status");
    const search = request.nextUrl.searchParams.get("q")?.toLowerCase().trim();

    const filtered = bookings.filter((b) => {
      if (status && status !== "all" && b.status !== status) return false;
      if (search) {
        const hay = `${b.referenceCode} ${b.patientName} ${b.patientEmail} ${b.serviceName} ${b.specialistName}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    return NextResponse.json({ bookings: filtered });
  } catch (error) {
    console.error("Failed to fetch bookings:", error);
    return NextResponse.json(
      { error: "Unable to load bookings." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      patientName,
      patientEmail,
      patientPhone,
      serviceId,
      specialistId,
      appointmentDate,
      timeSlot,
      concerns,
      isFirstVisit,
      status,
      adminNotes,
    } = body ?? {};

    if (!patientName || !patientEmail || !patientPhone || !serviceId || !appointmentDate || !timeSlot) {
      return NextResponse.json(
        { error: "Please complete all required appointment fields." },
        { status: 400 }
      );
    }

    const booking = await createBooking({
      patientName: String(patientName),
      patientEmail: String(patientEmail),
      patientPhone: String(patientPhone),
      serviceId: String(serviceId),
      specialistId: specialistId ? String(specialistId) : undefined,
      appointmentDate: String(appointmentDate),
      timeSlot: String(timeSlot),
      concerns: concerns ? String(concerns) : undefined,
      isFirstVisit: typeof isFirstVisit === "boolean" ? isFirstVisit : true,
      status,
      adminNotes: adminNotes ? String(adminNotes) : undefined,
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error) {
    console.error("Failed to create booking:", error);
    return NextResponse.json(
      { error: "Unable to create appointment." },
      { status: 500 }
    );
  }
}
