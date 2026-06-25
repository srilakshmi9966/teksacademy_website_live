import Image from "next/image";
import Link from "next/link";
const vector = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/vector.webp";
const icon1 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-1.webp";
const icon2 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-2.webp";
const icon3 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-3.webp";
const icon4 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-4.webp";
const icon5 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-5.webp";
const icon6 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-6.webp";
const icon7 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-7.webp";
const icon8 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/icon-8.webp";
// const img1 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/img-1.webp";
// const img2 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/img-2.webp";
// const img3 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/img-3.webp";
// const img4 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/img-4.webp";
// const img5 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/img-5.webp";
// const img6 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/img-6.webp";
// const img7 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/img-7.webp";
// const img8 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/guwahati/img-8.webp";

const cardData = [
    {
        src: icon1,
        alt: "Graduation Certificate",
        text: "Get an Admission Letter, ID Card,T-Shirt from IIT Guwahati",
    },
    {
        src: icon2,
        alt: "Get access to E&ICT Academy",
        text: "Get access to E&ICT Academy IIT faculty Guest Lectures",
    },
    {
        src: icon3,
        alt: "AI infused curriculum co-designed with E&ICT IIT faculties",
        text: "AI infused curriculum co-designed with E&ICT IIT faculties",
    },
    {
        src: icon4,
        alt: "Experience program orientation at E&ICT IIT Guwahati",
        text: "Experience program orientation at E&ICT IIT Guwahati",
    },
    {
        src: icon5,
        alt: "Join a 2-day offline hackathon at E&ICT IIT Guwahati!",
        text: "Join a 2-day offline hackathon at E&ICT IIT Guwahati!",
    },
    {
        src: icon6,
        alt: "Participate offline for 2 days in an exclusive hackathon at E&ICT IIT Guwahati campus",
        text: "A prestigious graduation ceremony at E&ICT Academy IIT Guwahati",
    },
    {
        src: icon7,
        alt: "Get an E&ICT IIT Guwahati alumni status and connect with top professionals",
        text: "Get an E&ICT IIT Guwahati alumni status and connect with top professionals",
    },
    {
        src: icon8,
        alt: "Career services post program completion by Teks Academy",
        text: "Career services post program completion by Teks Academy",
    },
];
export default function Iitguwathi() {
    return (
        <>
            <div className="main_container">
                <div className='flex flex-col px-6 lg:px-0 gap-y-8 xl:gap-y-10 py-2 lg:py-3 xl:py-4 2xl:py-6 3xl:py-8 '>
                    {/* Heading */}
                    <div className="flex justify-center w-full">
                        <div className="relative px-2 w-fit flex flex-col items-center">
                            <div className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                                <span className="">E&ICT ACADEMY,&nbsp;</span><span className="text-[#2A619D]">IIT&nbsp;Guwahati</span>
                            </div>
                            <svg className="absolute top-6 w-full h-auto" // Increased width and height
                                viewBox="0 0 110 12">
                                <path
                                    d="M0 10 Q80 -4 190 27"
                                    stroke="orangered"
                                    strokeWidth="0.3"
                                    fill="transparent"
                                    strokeLinecap="square" />
                            </svg>
                        </div>
                    </div>
                    {/* 8 images + content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-6 2xl:gap-8 w-full xl:mt-4">
                        {cardData.map((card, index) => (
                            <div key={index} className="flex border w-full bg-white border-[#FE543D] rounded-lg shadow-md relative">
                                <div className="w-1/3 md:w-1/4 lg:w-[30%]  flex justify-center items-center">
                                    <Image
                                        width={120}
                                        height={130}
                                        src={card.src}
                                        alt={card.alt}
                                        className="h-24 w-24 relative -mt-2 mb-2 xl:p-1 lg:w-28 lg:h-28 xl:w-20 xl:h-20 2xl:w-24 2xl:h-28 3xl:w-28 3xl:h-32"
                                    />
                                </div>
                                <div className="bg-[#2a619d] w-2/3 md:w-3/4 lg:w-[70%] rounded-lg flex justify-center items-center p-3">
                                    <div className="xl:leading-4 2xl:leading-[24px] 3xl:leading-[32px] text-[0.74rem] md:text-[0.84rem] lg:text-[0.9rem] xl:text-[0.64rem] 2xl:text-[0.8rem] 3xl:text-[1rem] leading-[24px] tracking-[-0.002em] font-medium text-white">
                                        {card.text}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* 8 images */}
                 
                    <div className="text-center pb-4">
                        <Link href="/discover/contact-us">
                            <button
                                className="px-6 w-36 h-10 rounded-lg font-medium  2xl:w-[12rem] 2xl:h-10 3xl:w-[14rem] 3xl:h-11 sm:text-[14px] md:text-[14px] lg:text-[16px] xl:text-[0.8rem] 2xl:text-[1rem] 3xl:text-[1.2rem] xs:text-[14px] xs:w-40 shadow-md transition bg-white text-[#2a619d] hover:bg-[#2a619d]  border-[#2a619d] border hover:text-white"
                            >
                                Enquiry Now
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}
