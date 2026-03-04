import { NextRequest, NextResponse } from "next/server";
// @ts-expect-error paynow might not have types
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

    // Set result and return URLs
    // In a real app, these would be your actual endpoints
    const appUrl = process.env.APP_URL || "http://localhost:3000";
    paynowInstance.resultUrl = `${appUrl}/api/paynow/update`;
    paynowInstance.returnUrl = `${appUrl}/payment-status`;
  }
  return paynowInstance;
}

export async function POST(req: NextRequest) {
  try {
    const { items, reference, email } = await req.json();

    const paynow = getPaynowInstance();
    const payment = paynow.createPayment(reference, email);

    if (items && Array.isArray(items)) {
      items.forEach((item: { name: string; price: number }) => {
        payment.add(item.name, item.price);
      });
    }

    const response = await paynow.send(payment);

    if (response.success) {
      return NextResponse.json({
        success: true,
        redirectUrl: response.redirectUrl,
        pollUrl: response.pollUrl,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: response.error || "Failed to initiate payment",
        },
        { status: 400 },
      );
    }
  } catch (error: any) {
    console.error("Paynow initiation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal server error",
      },
      { status: 500 },
    );
  }
}
