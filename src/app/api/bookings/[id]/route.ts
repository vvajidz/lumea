import { NextRequest, NextResponse } from "next/server";
import { deleteBooking, updateBooking, type BookingStatus } from "@/lib/store";

const VALID_STATUSES: BookingStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

export async function PATCH(
  request: NextRequest,
  ctx: RouteContext<"/api/bookings/[id]">
) {
  try {
    const { id } = await ctx.params;
    const body = await request.json();
    const updates: Record<string, unknown> = {};

    if (body.status) {
      if (!VALID_STATUSES.includes(body.status)) {
        return NextResponse.json({ error: "Invalid status." }, { status: 400 });
      }
      updates.status = body.status;
    }
    if (typeof body.appointmentDate === "string") {
      updates.appointmentDate = body.appointmentDate;
    }
    if (typeof body.timeSlot === "string") {
      updates.timeSlot = body.timeSlot;
    }
    if (typeof body.specialistId === "string") {
      updates.specialistId = body.specialistId;
    }
    if (typeof body.adminNotes === "string") {
      updates.adminNotes = body.adminNotes;
    }

    const updated = await updateBooking(id, updates);
    if (!updated) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }
    return NextResponse.json({ booking: updated });
  } catch (error) {
    console.error("Failed to update booking:", error);
    return NextResponse.json(
      { error: "Unable to update booking." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  ctx: RouteContext<"/api/bookings/[id]">
) {
  try {
    const { id } = await ctx.params;
    const removed = await deleteBooking(id);
    if (!removed) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete booking:", error);
    return NextResponse.json(
      { error: "Unable to delete booking." },
      { status: 500 }
    );
  }
}
