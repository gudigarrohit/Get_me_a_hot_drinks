"use client"
import React, {  useState } from "react";
import Script from "next/script";
import { initiate } from "@/actions/useractions";
// import { useSession } from "next-auth/react";

const PaymentPage = ({ username }) => {
const [paymentform, setPaymentform] = useState({
  name: "",
  message: "",
  amount: ""
});


const handleChange= (e) => {
  setPaymentform({...paymentform, [e.target.name]: e.target.value})
}
// const { data: session } = useSession();

  const pay = async (amount) => {
    let a = await initiate(amount, username, paymentform)
    let orderId =a.id
    var options = {
      "key": process.env.NEXT_PUBLIC_KEY_ID, // Enter the Key ID generated from the Dashboard
      "amount": amount, // Amount is in currency subunits. 
      "currency": "INR",
      "name": "Get me a chai", //your business name
      "deScription": "Test Transaction",
      "image": "https://example.com/your_logo",
      "order_id": orderId, // This is a sample Order ID. Pass the id obtained in the response of Step 1
      "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
        "name": "<name>", //your customer's name
        "email": "<email>",
        "contact": "<phone>" //Provide the customer's phone number for better conversion rates 
      },
      "notes": {
        "address": "Razorpay Corporate Office"
      },
      "theme": {
        "color": "#3399cc"
      }
    }
    var rzp1 = new Razorpay(options);
    rzp1.open();

  }

  return (
    <>

      <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>


      <div className=" pt-15 w-full relative z-0 ">
        <img className='object-cover w-full h-[20vh] md:h-[15vh] ' src="coverimg.gif" alt="" />
        <div>
          <img className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-3 border-gray-800 md:w-30 w-24' src="profile.jpg" alt="" />
        </div>
      </div>
      <div className="info flex flex-col justify-center items-center mt-16">
        <div className='font-bold text-lg '>
          @{username}
        </div>
        <div className='text-gray-400 text-sm cursor-pointer mb-2'>
          Creating Animated art for VTT's
        </div>
        <div className='text-gray-400 text-sm cursor-pointer'>
          9,719 members . 82 posts . $15,450 / released
        </div>
        <div className="payment flex gap-4 mt-4 w-[80%] pb-13  ">
          <div className="supporters w-1/2 bg-slate-800 text-white  py-4.5 px-6 rounded-lg">
            {/* Show list of all the supporters as a leaderboard */}
            <h2 className="font-bold text-xl  mb-3">Supporters</h2>
            <ul className='font-medium pb-0.5 mx-4'>
              <li className='my-3 flex gap-2 items-center'>
                <img src="avatar.gif" alt="" className='size-5.5' />
                <span>Srujan donated ₹30 eith a message ""</span>
              </li>

            </ul>
          </div>

          <div className="makePayment w-1/2 bg-slate-800 text-white  font-medium pt-3 pb-22 px-5 rounded-lg">
            <h2 className="text-lg font-bold ">Make a Payment</h2>
            <div className='px-3 flex flex-col gap-4 mt-3'>
              <input onChange={handleChange} value={paymentform.name} name="name" type="text" className=' w-full py-2 px-3 text-white  rounded-lg bg-slate-900 border-1 border-slate-950  outline-none' placeholder='Enter Name' />
              <div className="flex gap-2 ">
                <input onChange={handleChange} value={paymentform.message } name="message" type="text" className='w-3/4 px-3 py-1.5  text-white rounded-lg bg-slate-900 border-1 border-slate-950 outline-none' placeholder='Enter Message' />
                <input onChange={handleChange} value={paymentform.amount} name="amount" type="text" className='w-1/4 px-3 py-1.5 text-white  rounded-lg bg-slate-900 border-1 border-slate-950 outline-none' placeholder='Enter Amount' />
              </div>
              <button type="button" className="cursor-pointer w-full  text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-lg px-4 py-1 text-center ">Pay</button>

              <div className="flex gap-4 mt-1 " >
                <button className=" px-3 py-2.5 rounded-lg bg-slate-900 border-1 border-slate-950 text-sm cursor-pointer  " onClick={() => pay(1000)}>Pay ₹10</button>
                <button className=" px-3 py-2.5 rounded-lg bg-slate-900 border-1 border-slate-950 text-sm cursor-pointer " onClick={() => pay(2000)}>Pay ₹20</button>
                <button className=" px-3 py-2.5 rounded-lg bg-slate-900 border-1 border-slate-950 text-sm cursor-pointer " onClick={() => pay(3000)}>Pay ₹30</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
