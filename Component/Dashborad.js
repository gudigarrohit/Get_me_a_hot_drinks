"use client"
import React, { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

const Dashborad = () => {
    const { data: session } = useSession
    const router = useRouter()
    const [form, setform] = useState({})


    useEffect(() => {
        if (!session) {
            router.push("/Login")
        }
    }, [router, session])

    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <div className=" flex items-center justify-center py-16.5">
                <div className="bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 border border-gray-200 h-[83.5vh] w-full max-w-5xl rounded-3xl shadow-2xl pt-3 pb-2  overflow-y-auto animate-fadeIn">


                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-0.5">
                        Welcome to Your Dashboard
                    </h1>

                    <form className="forms flex flex-col gap-1.5">
                        {/* Name */}
                        <div className="flex flex-col gap-0.5 w-3/4 m-auto">
                            <label htmlFor="name" className="font-semibold text-gray-800 text-[1rem]">
                                Name
                            </label>
                            <input
                                value={form.name || ""}
                                onChange={handlechange}
                                type="text"
                                name="name"
                                id="name"
                                className="bg-slate-300 border px-5 text-black font-semibold rounded-lg border-slate-400 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-0.5 w-3/4 m-auto">
                            <label htmlFor="email" className="font-semibold text-gray-800 text-[1rem]">
                                Email
                            </label>
                            <input
                                value={form.email || ""}
                                onChange={handlechange}
                                type="email"
                                name="email"
                                id="email"
                                className="bg-slate-300 border px-5 text-black font-semibold rounded-lg border-slate-400 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Username */}
                        <div className="flex flex-col gap-0.5 w-3/4 m-auto">
                            <label htmlFor="username" className="font-semibold text-gray-800 text-[1rem]">
                                Username
                            </label>
                            <input
                                value={form.username || ""}
                                onChange={handlechange}
                                type="text"
                                name="username"
                                id="username"
                                className="bg-slate-300 border px-5 text-black font-semibold rounded-lg border-slate-400 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Profile Picture */}
                        <div className="flex flex-col gap-0.5 w-3/4 m-auto">
                            <label htmlFor="profilepicture" className="font-semibold text-gray-800 text-[1rem]">
                                Profile Picture
                            </label>
                            <input
                                value={form.profilepicture || ""}
                                onChange={handlechange}
                                type="text"
                                name="profilepicture"
                                id="profilepicture"
                                className="bg-slate-300 border px-5 text-black font-semibold rounded-lg border-slate-400 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Cover Picture */}
                        <div className="flex flex-col gap-0.5 w-3/4 m-auto">
                            <label htmlFor="cover" className="font-semibold text-gray-800 text-[1rem]">
                                Cover Picture
                            </label>
                            <input
                                value={form.cover || ""}
                                onChange={handlechange}
                                type="text"
                                name="cover"
                                id="cover"
                                className="bg-slate-300 border px-5 text-black font-semibold rounded-lg border-slate-400 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* RazorPay ID */}
                        <div className="flex flex-col gap-0.5 w-3/4 m-auto">
                            <label htmlFor="razorpayid" className="font-semibold text-gray-800 text-[1rem]">
                                RazorPay ID
                            </label>
                            <input
                                value={form.razorpayid || ""}
                                onChange={handlechange}
                                type="text"
                                name="razorpayid"
                                id="razorpayid"
                                className="bg-slate-300 border px-5 text-black font-semibold rounded-lg border-slate-400 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* RazorPay Secret */}
                        <div className="flex flex-col gap-0.5 w-3/4 m-auto">
                            <label htmlFor="razorpaysecrete" className="font-semibold text-gray-800 text-[1rem]">
                                RazorPay Secret
                            </label>
                            <input
                                value={form.razorpaysecrete || ""}
                                onChange={handlechange}
                                type="text"
                                id="razorpaysecrete"
                                name="razorpaysecrete"
                                className="bg-slate-300 border px-5 text-black font-semibold rounded-lg border-slate-400 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Save Button */}
                        <div className="flex justify-center">
                            <button
                                type="button"
                                className="w-1/2 mt-4 cursor-pointer relative inline-flex items-center justify-center p-0.5 overflow-hidden text-[1rem] font-bold text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:outline-none"
                            >
                                <span className="relative w-full py-2 transition-all ease-in duration-75 bg-gray-200 rounded-md group-hover:bg-transparent">
                                    Save
                                </span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Dashborad