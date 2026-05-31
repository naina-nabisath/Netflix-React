// import React from 'react'
import bg from '../assets/bgimg.jpg'

function Nav() {
    return (
        <>
            <div className="relative py-10 overflow-hidden w-full">
                <div 
                    style={{ backgroundImage: `url(${bg})` }} 
                    className='absolute inset-0 bg-cover bg-center opacity-40 z-0'
                ></div>
                <div className='relative z-10 w-full'>
                    {/* Added px-4 md:px-10 to give a neat look without hitting the hard edge of the screen */}
                    <div className="flex justify-between items-center px-4 md:px-10">
                        <div className="text-4xl font-bold text-red-600 tracking-wider">
                            NETFLIX
                        </div>
                        <div className="flex">
                            <div>
                                <select name="lang" id="lang" className="border border-gray-50 pr-25 p-1 mr-2 bg-black text-white rounded">
                                    <option className="text-black" value="english">English</option>
                                    <option className="text-black" value="arabic">Arabic</option>
                                </select>
                            </div>
                            <button className="bg-red-600 px-5 py-1 rounded font-semibold text-white">Sign In</button>
                        </div>
                    </div>

                    <div className="flex flex-col items-center py-30 px-4 text-white">
                        <div className="text-7xl font-extrabold text-center leading-tight">
                            Unlimited films, <br/> series and more
                        </div>
                        <div className="py-5 font-bold text-[30px]">
                            Starts at 149. Cancel at any time.
                        </div>
                        <p className='text-2xl text-center max-w-2xl'>
                            Ready to watch? Enter your email to create or reset your membership.
                        </p>
                        <div className="py-5 flex flex-wrap justify-center gap-4">
                            <input 
                                className="border p-5 font-bold text-2xl border-gray-500 bg-black/60 text-white rounded pr-30" 
                                type="text" 
                                placeholder="Enter Email" 
                            />
                            <button className="bg-red-600 p-5 px-8 font-bold text-2xl rounded hover:bg-red-700 transition">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Nav;