import Image from 'next/image';
import React from 'react'
const vector = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/vector.webp";
const icon2 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-2.webp";
const icon4 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-4.webp";
const icon7 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-7.webp";
const tshirt = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/tshirt.webp";

const Tshirtsection = () => {
    return (
        <div className='main_container '> 
            <div className='py-6 flex flex-col items-center'>
                <div className='flex justify-center'>
                    <div className="relative px-2 lg:mb-12 w-fit lg:mt-4 flex flex-col items-center">
                        <div className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex flex-col items-center justify-center">
                            <div className='h-4 lg:h-12'><span className="h-auto">Collaboration&nbsp;with&nbsp;</span><span className="text-[#2A619D]">E&ICT&nbsp;Academy,&nbsp;</span></div><div><span className='text-[#2A619D] h-auto'>IIT Guwahati opens doors to</span></div>
                        </div>
                        <svg className="absolute top-10 lg:top-16 w-7/12 h-auto" // Increased width and height
                            viewBox="0 0 110 12">
                            <path
                                d="M0 11 Q80 2 190 24"
                                stroke="orangered"
                                strokeWidth="0.3"
                                fill="transparent"
                                strokeLinecap="square" />
                        </svg>
                    </div>
                </div>
                <div className="w-full mb-5 lg:w-11/12 lg:mx-auto">
                    <div className="flex flex-col items-center gap-y-5 lg:gap-y-0 lg:gap-x-8 lg:flex-row justify-center mt-8">
                        {/* First Column (T-shirt Image) */}
                        <div className="w-full lg:w-3/5 flex justify-center">
                            <img
                             src={tshirt} className="w-11/12  tshirt_img h-auto px-3" alt="teksacademy T-shirt" />
                        </div>
                        {/* Second Column (Cards Section) */}
                        <div className="w-full lg:w-2/5 px-4 sm:px-6 md:px-8 lg:px-4 flex flex-col justify-between gap-4">
                            <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-rows-2 xl:grid-rows-2 2xl:grid-rows-3 gap-y-8">
                                {/* First Item aligned left */}
                                <div className='w-full flex justify-start '>
                                    <div className="flex cartoon_card_size border w-[13.75rem] h-[5.125rem] lg:h-[4rem] lg:w-3/4 xl:h-[5.125rem] xl:w-[80%] bg-white border-[#FE543D] rounded-lg shadow-md relative">
                                        <div className="w-[35%] h-full flex items-center justify-center">
                                            <Image
                                            width={200}
                                            height={300}
                                                src={icon2}
                                                alt="Graduation Certificate"
                                                className="h-auto cartoon_card_img w-auto 2xl:h-full relative z-10 -top-2"
                                            />
                                        </div>
                                        <div className="bg-[#2a619d] w-[65%] ml-2 absolute top-0 right-0 h-full rounded-lg flex justify-center items-center p-3">
                                            <div className="2xl:text-[14px] cartoon_card_theory xl:text-[12px] lg:text-[9px] text-[10px]  font-light text-white">
                                                Get access to E&ICT Academy IIT faculty Guest Lectures
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Second Item aligned right */}
                                <div className='w-full flex justify-end'>
                                    <div className="flex cartoon_card_size border w-[13.75rem] h-[5.125rem] lg:h-[4rem] lg:w-3/4 xl:h-[5.125rem] xl:w-[80%] bg-white border-[#FE543D] rounded-lg shadow-md relative">
                                        <div className="w-[35%] h-full flex items-center justify-center">
                                            <Image
                                            width={500}
                                            height={400}
                                                src={icon4}
                                                alt="Graduation Certificate"
                                                className="h-auto cartoon_card_img w-auto relative z-10 -top-2"
                                            />
                                        </div>
                                        <div className="bg-[#2a619d] w-[65%] ml-2 absolute top-0 right-0 h-full rounded-lg flex justify-center items-center p-3">
                                            <div className="2xl:text-[14px] cartoon_card_theory xl:text-[12px] lg:text-[9px] text-[10px]  font-light text-white">
                                                Experience program orientation at E&ICT IIT Guwahati.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Third Item aligned left */}
                                <div className='w-full flex justify-start'>
                                    <div className="flex cartoon_card_size border w-[13.75rem] h-[5.125rem] lg:h-[4rem] lg:w-3/4 xl:h-[5.125rem] bg-white border-[#FE543D] rounded-lg shadow-md relative">
                                        <div className="w-[35%] h-full flex items-center justify-center">
                                            <Image
                                            width={300}
                                            height={500}
                                                src={icon7}
                                                alt="Graduation Certificate"
                                                className="h-auto cartoon_card_img w-auto relative z-10 -top-2"
                                            />
                                        </div>
                                        <div className="bg-[#2a619d] w-[65%] ml-2 absolute top-0 right-0 h-full rounded-lg flex justify-center items-center p-3">
                                            <div className="2xl:text-[14px] cartoon_card_theory xl:text-[11px] lg:text-[9px] text-[10px]  font-light text-white">
                                                Get an E&ICT IIT Guwahati alumni status and connect with top professionals
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Tshirtsection;