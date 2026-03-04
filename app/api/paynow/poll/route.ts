import { NextRequest, NextResponse } from "next/server";
// @ts-expect-error - paynow might not have types
import { Paynow } from "paynow";

let paynowInstance: any = null;

function getPaynowInstance() {
  if (!paynowInstance) {
    const id = process.env.PAYNOW_INTEGRATION_ID;
    const key = process.env.PAYNOW_INTEGRATION_KEY;

    if (!id || !key) {
      throw new Error(
        "PAYNOW_INTEGRATION_ID and PAYNOW_INTEGRATION_KEY are required",
      );
    }

    paynowInstance = new Paynow(id, key);
  }
  return paynowInstance;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const pollUrl = searchParams.get("pollUrl");

    if (!pollUrl) {
      return NextResponse.json(
        { success: false, error: "pollUrl is required" },
        { status: 400 },
      );
    }

    const paynow = getPaynowInstance();
    const status = await paynow.pollTransaction(pollUrl);

    return NextResponse.json({
      success: true,
      paid: status.paid(),
      status: status.status,
      reference: status.reference,
      amount: status.amount,
      paynowReference: status.paynowReference,
    });
  } catch (error: any) {
    console.error("Paynow polling error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal server error",
      },
      { status: 500 },
    );
  }
}
