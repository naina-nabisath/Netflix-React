// import React from 'react'

function Subscription() {
  return (
    // Changed h-screen to py-16 so it stacks perfectly under your other sections
    <div className="bg-black text-white flex flex-col items-center justify-center gap-6 py-5 px-4 mt-0">
        <div className="text-xl md:text-2xl text-center max-w-2xl text-gray-200">
            Ready to watch? Enter your email to create or restart your membership.
        </div>
        
        {/* Added flex-wrap and responsive width controls so it looks clean on mobile too */}
        <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-3xl">
            <input 
                className="border border-gray-500 p-4 w-full sm:w-96 bg-black/60 text-white rounded focus:outline-none focus:ring-2 focus:ring-white" 
                type="email" 
                placeholder="Email Address" 
            />
            <button className="bg-red-600 hover:bg-red-700 transition duration-200 text-white font-bold text-xl md:text-2xl py-4 px-8 rounded w-full sm:w-auto">
                Get Started
            </button>
        </div>
    </div>
  )
}

export default Subscription;