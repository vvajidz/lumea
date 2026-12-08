import { NextRequest, NextResponse } from "next/server";
import { deleteInquiry, updateInquiry, type InquiryStatus } from "@/lib/store";

const VALID_INQUIRY_STATUSES: InquiryStatus[] = ["new", "replied", "archived"];

export async function PATCH(
  request: NextRequest,
  ctx: RouteContext<"/api/inquiries/[id]">
) {
  try {
    const { id } = await ctx.params;
    const body = await request.json();
    if (!VALID_INQUIRY_STATUSES.includes(body?.status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }
    const updated = await updateInquiry(id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ inquiry: updated });
  } catch (error) {
    console.error("Failed to update inquiry:", error);
    return NextResponse.json(
      { error: "Unable to update inquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  ctx: RouteContext<"/api/inquiries/[id]">
) {
  try {
    const { id } = await ctx.params;
    const removed = await deleteInquiry(id);
    if (!removed) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete inquiry:", error);
    return NextResponse.json(
      { error: "Unable to delete inquiry." },
      { status: 500 }
    );
  }
}
