// import React from 'react'

function Footer() {
    return (
        <div className="text-[16px]" text-gray-600 mb-0>
            <div className=" underline">
                <div className="mb-10">Questions? Contact us.</div>
                <div className="flex justify-between">
                    <div className="w-[200px] list-none underline">
                        <li>FAQ</li>
                        <li>Help Center</li>
                        <li>Account</li>
                        <li>Media Center</li>
                        <li>Investor Relation</li>
                    </div>
                    <div className="w-[200px] list-none underline">
                        <li>FAQ</li>
                        <li>Help</li>
                        <li>Centre</li>
                        <li>Account</li>
                        <li>Media</li>
                    </div><div className="w-[200px] list-none underline">
                        <li>FAQ</li>
                        <li>Help</li>
                        <li>Centre</li>
                        <li>Account</li>
                        <li>Media</li>
                    </div><div className="w-[200px] list-none underline">
                        <li>FAQ</li>
                        <li>Help</li>
                        <li>Centre</li>
                        <li>Account</li>
                        <li>Media</li>
                    </div>
                </div>


            </div>

            <div className="my-15">
                <select name="lang" id="lang" className="border border-gray-50 pr-25 p-1 mr-2 bg-black text-white rounded">
                    <option className="bg-white text-black" value="english">English</option>
                    <option className="bg-white text-black" value="arabic">Arabic</option>
                </select>
            </div>

            <div className="mt-5 pb-20">
                <div>Netflix India</div>
                <div className="text-[12px] text-gray-500">
                    This page is protected by Google reCAPTCHA to ensure you're not a bot.
                    <span className="text-blue-500 underline">Learn More</span>
                </div>

            </div>

            

        </div>
    )
}

export default Footer