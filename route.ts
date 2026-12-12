import { NextResponse } from "next/server";
// TODO: Verify Razorpay's payment signature on the server before marking an order paid.
// Never accept a client-side "payment successful" flag as proof of payment.
export async function POST(){return NextResponse.json({error:"Payment verification is not configured."},{status:501});}
