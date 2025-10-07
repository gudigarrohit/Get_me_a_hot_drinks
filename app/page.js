import React from "react";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center gap-5 justify-center text-white py-18">

        <div className="text-white font-bold text-4xl flex  justify-center items-center">
          <span className="mt-8"> Get Me a Chai</span>
          <span><img src="/tea.gif" width={100} alt="" /></span>
        </div>
        <p className="font-semibold text-lg text-center ">A crowdfunding platform for creators. Get funded by your fans and follwers. Start now!</p>

        <div className="flex gap-3">
          <button type="button" className="cursor-pointer relative inline-flex items-center justify-center p-0.5  overflow-hidden text-lg font-bold text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white  focus:outline-none ">
            <span className="relative w-30 py-1.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent"> Start Now</span></button>

          <button type="button" className="cursor-pointer relative inline-flex items-center justify-center p-0.5  overflow-hidden text-lg font-bold text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white  focus:outline-none ">
            <span className="relative w-30 py-1.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">Read More</span></button>

        </div>

      </div>

      <div className="bg-white h-0.5 opacity-10 m-auto w-[96%] rounded-md">
      </div>

      <div className="text-white flex flex-col  gap-5 justify-center py-15 container m-auto ">
        <h1 className="text-2xl font-bold text-center">Your Fans can buy you a chai </h1>

        <div className="flex justify-evenly py-2  gap-2">

          <div className="item w-[33.33vw] flex flex-col justify-center items-center gap-5">
            <img className=" rounded-full  p-1.5" src="/man.gif" width={100} alt="" />
            <p className="font-bold text-center">Fund Yourself and get some tea for your self.</p>
          </div>

          <div className="item w-[33.33vw] flex flex-col justify-center items-center gap-5">
            <img className="rounded-full  p-1.5" src="/coin.gif" width={80} alt="" />
            <p className="font-bold text-center">Brew happiness without breaking the bank.</p>
          </div>

          <div className="item w-[33.33vw] flex flex-col justify-center items-center gap-5">
            <img className="rounded-full  p-1.5" src="/group.gif" width={100} alt="" />
            <p className="font-bold text-center">Your fans are available for you to help you.</p>
          </div>
        </div>
      </div>

    </>
  );
}
