// import React from 'react'

import { useState } from "react"

function Questions() {
    const [activeIndex, setActiveIndex]=useState(null)

    const handleToggle = (index) =>{
        setActiveIndex((prevIndex)=>(prevIndex===index?null:index))
    }

    const QandA = [
        {
            question: "What is Netflix?",
            answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"

        },
        {
            question: "What is Netflix?",
            answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"

        },
        {
            question: "What is Netflix?",
            answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"

        },
        {
            question: "What is Netflix?",
            answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"

        },
        {
            question: "What is Netflix?",
            answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"

        },
        {
            question: "What is Netflix?",
            answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"

        }
    ]
    return (
        <div className="py-10 h-screen">
            <div className="text-2xl font-bold py-5">Frequently Asked Questions</div>
            {QandA.map((items, index) => {
                return(
                <div key={index}>
                    <div onClick={()=>handleToggle(index)} className="cursor-pointer text-2xl bg-gray-600 p-5 flex items-center justify-between px-10 ">
                    <div>{items.question}</div>
                    <div className="text-5xl font-bold ">
                        {activeIndex === index ? "x" : "+"}
                    </div>
                </div>
                <div className={`bg-gray-600 text-xl overflow-hidden 
                                ${activeIndex===index ? "max-h-[500px]" : "max-h-0"} 
                                duration-500 px-5 mb-1 py-1`}>
                    {items.answer}
                </div>
            </div>
                )
            })}
        </div>
    )
}

export default Questions