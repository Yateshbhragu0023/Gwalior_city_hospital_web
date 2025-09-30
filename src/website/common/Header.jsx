import React, { useEffect, useState } from 'react'
import { HiBars3 } from "react-icons/hi2";
import { RxCross1 } from "react-icons/rx";
import { Link } from 'react-router-dom';

export default function Header() {


    const [menu, setMenu] = useState(false)

    const menubar = [
        {
            id: 1,
            name: 'Home ',
            to: "#"
        },
        {
            id: 2,
            name: 'About ',
            to: "#about"
        },
        {
            id: 3,
            name: 'Service',
            to: "#service"
        },
        {
            id: 4,
            name: 'Doctors',
            to: "#team"
        },
        {
            id: 5,
            name: 'Contact',
            to: "#contact"
        }

    ]



    return (
        <div className="bg-[#14B8A6]/70   py-3 shadow-lg w-full transition-all fixed top-0 z-[999]">
            <div className=' relative md:w-[85%] sm:w-[90%] w-[95%] mx-auto flex justify-between items-center'>
                <div>
                    <Link to={"/"}>
                        <h1 className='uppercase text-white md:text-3xl sm:text-2xl text-xl font-semibold'>gwalior City</h1>
                        <h1 className='font-semibold md:text-xl sm:text-lg text-sm text-cyan-800'>HOSPITAL</h1>
                    </Link>
                </div>
                <div className='hidden md:block'>
                    <ul className='flex justify-between gap-6 text-[17px]'>
                        {
                            menubar.map(
                                (data, i) => {
                                    return (
                                       <a href={data.to}>
                                            <li className='text-white font-semibold hover:text-cyan-700'>{data.name}</li>
                                        </a>
                                    )
                                }
                            )
                        }

                    </ul>
                </div>

                <div>
                    <Link to={'/contact'}>
                        <button className=' px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold hidden md:block transition-all duration-150' >Book Now</button>
                    </Link>
                </div>

                <div className='text-white md:hidden block'>
                    {
                        menu == false
                            ?
                            <HiBars3 size={28} onClick={() => setMenu(!menu)} />
                            :
                            <RxCross1 size={20} onClick={() => setMenu(!menu)} />
                    }
                </div>

            </div>
            {/* side menu */}
            <div className={`absolute top-[64px] right-0 ${menu ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}  w-[200px] h-screen  p-6 pt-10 bg-[#14B8A6]/70 transition-all duration-150`}>
                <ul className=''>
                    {
                        menubar.map(
                            (data, i) => {
                                return (
                                    <Link to={data.to} key={data.id}>
                                        <li className='text-white py-3 hover:text-[#AB854F]'>{data.name}</li>
                                    </Link>
                                )
                            }
                        )
                    }
                </ul>

            </div>
        </div>
    )
}
