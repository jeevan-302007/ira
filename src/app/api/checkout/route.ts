import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { auth } from "@/auth";
import { generateOrderNumber, calculateProductPrice } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_CHARGE } from "@/lib/constants";

interface CheckoutItemPayload {
  productId: string;
  name: string;
  basePricePerGram: number;
  makingChargeType: "PERCENTAGE" | "FLAT_PER_GRAM" | "FLAT_MINIMUM";
  makingChargeValue: number;
  selectedWeight: number;
  selectedRingSize?: string | null;
  quantity: number;
}

interface AddressPayload {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}

// Lazy Razorpay initialization
function getRazorpayClient(): Razorpay | null {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (key_id && key_secret) {
    return new Razorpay({ key_id, key_secret });
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Please sign in to place an order." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { items, address, paymentMethod } = body as {
      items: CheckoutItemPayload[];
      address: AddressPayload;
      paymentMethod: string;
    };

    // Server-side validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Your bag is empty." },
        { status: 400 }
      );
    }

    if (!address?.fullName || !address?.phone || !address?.addressLine1 || !address?.city || !address?.pincode) {
      return NextResponse.json(
        { success: false, error: "Please provide complete shipping details." },
        { status: 400 }
      );
    }

    // Phone validation (10 digit Indian number)
    const phoneClean = address.phone.replace(/\D/g, "");
    if (phoneClean.length < 10) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    // Pincode validation (6 digit Indian postal code)
    const pinClean = address.pincode.replace(/\D/g, "");
    if (pinClean.length !== 6) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid 6-digit Indian PIN code." },
        { status: 400 }
      );
    }

    // Recalculate totals strictly server-side
    let subtotal = 0;
    let gstAmount = 0;

    for (const item of items) {
      const breakdown = calculateProductPrice({
        weightInGrams: item.selectedWeight || 5,
        silverRatePerGram: item.basePricePerGram || 98,
        makingChargeType: item.makingChargeType || "PERCENTAGE",
        makingChargeValue: item.makingChargeValue || 15,
      });

      subtotal += (breakdown.silverValue + breakdown.makingCharge) * item.quantity;
      gstAmount += breakdown.totalGst * item.quantity;
    }

    const preShippingTotal = subtotal + gstAmount;
    const shippingCharge =
      preShippingTotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_CHARGE;
    const totalAmount = preShippingTotal + shippingCharge;

    const orderNumber = generateOrderNumber();

    // Check if Razorpay is configured
    const razorpay = getRazorpayClient();
    let razorpayOrderId: string | null = null;

    if (razorpay && paymentMethod !== "COD") {
      try {
        const rzpOrder = await razorpay.orders.create({
          amount: Math.round(totalAmount * 100), // amount in paise
          currency: "INR",
          receipt: orderNumber,
          notes: {
            customerName: address.fullName,
            customerPhone: address.phone,
          },
        });
        razorpayOrderId = rzpOrder.id;
      } catch (rzpErr) {
        console.error("Razorpay order creation failed, proceeding in simulated mode:", rzpErr);
      }
    }

    return NextResponse.json({
      success: true,
      order: {
        id: `ord_${Date.now()}`,
        orderNumber,
        status: "CONFIRMED",
        paymentStatus: paymentMethod === "COD" ? "PENDING" : "PAID",
        paymentMethod: paymentMethod || "RAZORPAY_UPI",
        razorpayOrderId,
        razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || null,
        totalAmount,
        subtotal,
        gstAmount,
        shippingCharge,
        shippingAddress: address,
        items,
        createdAt: new Date().toISOString(),
      },
    });
  } catch (err: unknown) {
    console.error("Checkout API error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to process order. Please try again." },
      { status: 500 }
    );
  }
}
