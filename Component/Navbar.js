"use client"
import React, { useState ,useEffect, useRef } from 'react'
import { useSession,  signOut } from 'next-auth/react'
import Link from "next/link";
import { CgProfile } from "react-icons/cg";


const Navbar = () => {
  const { data: session } = useSession()
  const [showdropdown, setshowdropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setshowdropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className='z-10 bg-slate-950 flex fixed top-0 w-full  text-white justify-between h-15 items-center px-2.5 md:px-8'>
      <Link href={"/"} className="cursor-pointer logo font-bold text-xl pl-3 flex items-center gap-0.5"><img className='mb-3 md:w-14 w-10 ' src="/tea.gif" alt="" /><span >GetmeAChai</span></Link>

      <div className='flex gap-2 items-center '>
        {session && <div className="relative"  ref={dropdownRef} >
          <button  onClick={() => setshowdropdown(!showdropdown)}  id="dropdownHoverButton" data-dropdown-toggle="dropdownHover" data-dropdown-trigger="hover" type="button" className="  cursor-pointer flex items-center justify-center gap-1.5  text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-1 focus:outline-none focus:ring-blue-300  rounded-lg text-sm px-2 py-2 text-center  font-bold">Welcome {session.user.email}
            <svg className="w-2.5 h-2.5 mt-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m1 1 4 4 4-4" />
            </svg>
          </button>

          <div id="dropdownHover" className={`z-10 ${showdropdown ? "" : "hidden"} absolute -bottom-23 right-0 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-40  dark:bg-gray-700`}>
            <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownHoverButton">
              <li>
                <Link href="/dashboard" className=" text-[.99rem] font-bold px-4 py-1.5 flex items-center justify-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Dashborad</Link>
              </li>
                <li>
                <Link href={`/${session.user.name}`} className=" text-[.99rem] font-bold px-4 py-1.5 flex items-center justify-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Profile<CgProfile className='size-5' /></Link>
              </li>
            </ul>
          </div>
        </div>
        }

        {session && <button onClick={() => signOut()} type="button" className="cursor-pointer text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-1 focus:outline-none focus:ring-blue-300  rounded-lg text-sm px-2.5 py-2 text-center  font-bold">Sign out</button>}



        {!session && <Link href={"Login"}>
          <button type="button" className="cursor-pointer text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-1 focus:outline-none focus:ring-blue-300  rounded-lg text-sm px-5 py-2 text-center  font-bold" >Login</button>
        </Link>}
      </div>
    </nav>
  )
}

export default Navbar
