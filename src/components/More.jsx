// import React from 'react'
import { CiMonitor } from "react-icons/ci";
import { MdDownload } from "react-icons/md";
import { VscTelescope } from "react-icons/vsc";
import { PiIdentificationCard } from "react-icons/pi";

function More() {
    const reasons = [
        {
            "title": "Enjoy on your TV",
            "para": "Watch on smart TVs, Playstaions, Xbox, Chromecast, Apple TV, Blu-ray players and more",
            "icon": <CiMonitor />
        },
        {
            "title": "Download your shows to watch offline",
            "para": "Save your favourites easily and always have something to watch.",
            "icon": <MdDownload />
        },
        {
            "title": "Watch everywhere",
            "para": "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
            "icon": <VscTelescope />
        },
        {
            "title": "Create profiles for kids",
            "para": "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
            "icon": <PiIdentificationCard />
        }
    ]
    return (
        <div className="mt-10">
            <div className="font-bol text-2xl mb-5">
                More reason to join
            </div>
            <div className=" relative flex gap-5">
                {reasons.map((reason, index) => {
                    return (
                        <div key={index} className="w-[400px] h-[300px] rounded-2xl p-10 bg-gradient-to-b from-blue-950 to-gray-900 relative">
                            <div className="font-bold text-[24px]">{reason.title}</div>
                            <div className="py-5 text-gray-400 text-[16px]">{reason.para}</div>
                            <div className="text-7xl right-0 mr-10 absolute opacity-60 bottom-0">{reason.icon}</div>
                        </div>
                    )
                })}
            </div>


            <div className="h-8">

            </div>
        </div>

        
    )
}

export default More