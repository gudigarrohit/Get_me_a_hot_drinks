import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Razorpay from "razorpay";
import connectDB from "@/db/connectDb";
import Payment from "@/models/Payment";



export const POST = async (req) => {
    await connectDB()
    let body = await req.formData()
    body = Object.fromEntries(body)
    let p = await Payment.findOne({ oid: body.razorpay_order_id })git init
    if (!p) {
        return NextResponse.error({success : false ,message:"Order Id not found"})
    }
    let xx = validatePaymentVerification({ "order_id": body.razorpay_order_id, "payment_id": body.razorpay_payment_id}, body.razorpay_signature , process.env.KEY_SECRET)

    if (xx) {
        const updatePayment = await Payment.findOneAndUpdate({ oid: body.razorpay_order_id }, { done: true }, { new: true })
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updatePayment.to_user}?paymentdone= true `)
    }
    else {
        return NextResponse.error("Payment verifications failed")
    }
}