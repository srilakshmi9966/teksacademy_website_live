import React from 'react'
const whatsupimage = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/whatsupimage.webp';
import Image from 'next/image';
import { MdOutlineWhatsapp } from "react-icons/md";
import Link from "next/link";

const whatupicon = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/whatupicon.webp';
const WhatsApp = () => {
    return (
        // <div>
        //     <img className={whatsupimage} alt='whatsupimage' />
        // </div>
        <div className="bg-[#0F2C47] text-white py-6 lg:py-8">
            <div className="main_container w-fit h-fit flex-col px-4 lg:px-0 mx-auto grid lg:grid-cols-2 gap-y-4 lg:gap-10 items-start">
                {/* Left Section */}
                <div className='space-y-3 lg:space-y-6 2xl:space-y-8 3xl:space-y-10 2xl:p-11 my-auto'>
                    <h2 className="text-xl lg:text-2xl xl:text-4xl 3xl:text-5xl font-bold leading-snug">
                        Teks Community Makes You!<br /> Updated, Upskilled and Unbeatable
                    </h2>
                    <div className="text-sm lg:text-base xl:text-lg opacity-80 text-md">
                        Learn the latest technologies, advanced skills, connect with experts, and grow with a network that pushes you towards success.
                    </div>
                    <button className="flex items-center bg-[#F75023] text-white p-[10px] lg:px-4 lg:py-3 rounded-lg font-normal hover:bg-[#e6451a]">
                        <Link href="https://whatsapp.com/channel/0029VaFmiZj545v4Iv5xD61p" target='_blanket' className='flex flex-row'><MdOutlineWhatsapp className='text-xl lg:text-2xl xl:text-3xl  ' />
                            <span className="ml-3 text-sm lg:text-lg 2xl:text-xl ">
                                Join&nbsp;WhatsApp&nbsp;Community
                            </span>

                        </Link>
                    </button>
                </div>
                {/* Right Section */}
                <div className="mx-auto ">
                    {/* Main Image */}
                    <Image
                        width={950}
                        height={240}
                        src={whatsupimage}
                        alt="whats up Chat Preview"
                        className="rounded-lg w-full h-full"
                    />
                    {/* Name Cards Section */}
                    <div className="grid md:px-10 2xl:px-0 grid-cols-1 2xl:grid-cols-2 gap-2 lg:gap-4 xl:gap-3 2xl:gap-x-10 w-full max-w-lg mt-6">
                        {/* Left Side Name Card */}
                        <div className='w-full flex justify-start'>
                            <div className="w-40 2xl:w-60 bg-white text-black border-2 border-red-500 shadow-lg rounded-lg px-3 py-1 flex items-center space-x-2">
                                <Image
                                    width={40}
                                    height={40}
                                    src={whatupicon}
                                    alt="Hack Jhon person"
                                    className="w-6 h-6 2xl:w-12 2xl:h-12 rounded-full"

                                />
                                <div>
                                    <p className="font-semibold text-xs 2xl:text-sm">vaishnavi</p>
                                    <p className="text-[10px] 2xl:text-xs">CTO at Teks Academy</p>
                                </div>
                            </div>
                        </div>
                        {/* Right Side Name Card */}
                        <div className='w-full flex justify-end'>
                            <div className="w-40 2xl:w-60 bg-white text-black border-2 border-red-500 shadow-lg rounded-lg px-3 py-1 flex items-center space-x-2">
                                <Image

                                    src={whatupicon}
                                    alt="Hack Jhon person"
                                    className="w-6 h-6 2xl:w-12 2xl:h-12 rounded-full"
                                    width={40}
                                    height={40}
                                />
                                <div>
                                    <p className="font-semibold text-xs 2xl:text-sm">Gayathri</p>
                                    <p className="text-[10px] 2xl:text-xs">SD at Teks Academy</p>
                                </div>
                            </div>
                        </div>
                        {/* Bottom Left Name Card */}
                        <div className="w-full flex justify-start 2xl:col-span-2 2xl:justify-center">
                            <div className="w-40 2xl:w-60 bg-white text-black border-2 border-red-500 shadow-lg rounded-lg px-3 py-1 flex items-center space-x-2">
                                <Image
                                    src={whatupicon}
                                    alt="Hack Jhon person"
                                    className="w-6 h-6 2xl:w-12 2xl:h-12  object-cover rounded-full"
                                    width={40}
                                    height={40}
                                />
                                <div>
                                    <p className="font-semibold text-xs 2xl:text-sm">kavya</p>
                                    <p className="text-[10px] 2xl:text-xs">DM at Teks Academy</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default WhatsApp