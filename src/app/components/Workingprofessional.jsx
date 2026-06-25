
import Image from "next/image";
const vector = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/vector.webp";
const google = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/google.webp";
import { FaArrowRight } from "react-icons/fa";
// import '../componentsCss/workingprofessionals.css'
const hansika = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/hansika.webp";
const jai_rishant = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/jai_rishant.webp"
const Poojitha_M = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/Poojitha_M.webp"
const pooja = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/pooja.webp"
const shiva_shankar = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/shiva_shankar.webp"
const praveen = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/praveen.webp"

const infozit = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_Stories/active.webp";
const dkrsolutionsinc_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/dkrsolutionsinc_logo.webp";
const honeyygroup = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/honeyygroup.webp";
const hcl_logo_black = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/hcl_logo_black.webp";
const gis = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Working_professionals/gis.webp";


import Link from "next/link";
export default function Workingprofessional({ courseData }) {
    // console.log(courseData)
    const working_pro_obj = [{ id: 1, image: hansika, alt: "hansika image", name: 'Hansika', department: 'BIM Designer', company_img: infozit, company_alt: 'active.in company logo' },
    { id: 2, image: jai_rishant, alt: "jai_rishant image", name: 'Jai Rishant', department: 'Digital Marketing', company_img: dkrsolutionsinc_logo, company_alt: 'dkrsolutionsinc company logo logo' },
    { id: 3, image: pooja, alt: "pooja image", name: 'Pooja', department: 'Jr. Developer', company_img: honeyygroup, company_alt: 'honeyygroup company logo' },
    { id: 5, image: Poojitha_M, alt: "Poojitha_M image", name: 'Poojitha M', department: 'GIS Engineer', company_img: gis, company_alt: 'gis company logo' },
    { id: 6, image: praveen, alt: "praveen image", name: 'Praveen ', department: 'Developer', company_img: hcl_logo_black, company_alt: 'hcl company logo' },
    { id: 4, image: shiva_shankar, alt: "shiva_shankar image", name: 'Siva Shankar', department: 'Digital Marketing', company_img: honeyygroup, company_alt: 'honeyygroup company logo' }
    ]
    return (
        <div className="main_container h-auto ">
            <div className="flex flex-col justify-center mx-auto 2xl:pb-4 ">
                {/* headLine */}
                <div className="h-fit mb-4 lg:my-3 xl:my-6 2xl:mt-10 flex flex-col items-center ">
                    <div className="relative w-fit flex flex-col items-center">
                        <div className="font-semibold text-[1rem] xs:text-[0.9rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                            <span className="text-[#2A619D]">We&nbsp;have&nbsp;Created&nbsp;</span><span className="">38000+&nbsp;Working&nbsp;Professionals</span>
                        </div>
                        <svg className="absolute top-5 lg:top-5 2xl:top-6 lg:w-9/12 w-full h-auto" // Increased width and height
                            viewBox="0 0 110 12">
                            <path
                                d="M4 7 Q80 0 190 17"
                                stroke="orangered"
                                strokeWidth="0.21"
                                fill="transparent"
                                strokeLinecap="square" />
                        </svg>
                    </div>
                    <div className="w-3/5 lg:w-full mt-1 sm:mt-2 xl:mt-4 3xl:mt-8 text-center 3xl:text-[1rem] lg:text-[13px] sm:text-[10px] xs:text-[10px] gap-y-2 flex flex-col lg:flex-row items-center justify-center">
                        Learn from industry experts, build your skills, and transform your future with your dream job!
                        <div className="flex items-center gap-x-1 lg:inline-block text-[14px] lg:text-[13px] ">
                            <span className='text-black ml-1'>
                                Let's Crack it
                            </span></div>
                    </div>
                </div>
                {/* cards */}
                <div className="mt-2 2xl:px-6 3xl:px-10 flex flex-col justify-center overflow-hidden">
                    <div className="overflow-x-hidden 2xl:overflow-visible w-full whitespace-nowrap lg:flex lg:mx-auto">
                        <div className="marquee_Woking_content space-x-3 xl:space-0 w-full 2xl:gap-2 xl:grid xl:grid-cols-6"> {/* Use inline-flex and space-x for horizontal layout */}
                            {
                                working_pro_obj.map((ele) => {
                                    return <div key={ele.id} className="bg-white border h-72  xl:h-[230px] 2xl:h-[280px] 3xl:h-[360px] shadow-lg inline-block text-gray-800">
                                        <Image
                                            width={250}
                                            height={300} src={ele.image} className="w-full h-[70%]" alt={ele.alt} />
                                        <div className="w-full h-[30%] flex flex-col">
                                            <div className="flex flex-col justify-center gap-1 2xl:gap-1 3xl:gap-3 items-center h-[50%] w-full">
                                                <h3 className="font-medium text-[13px] xl:text-[10px] 2xl:text-[13px] 3xl:text-[1.1rem] leading-[13px] text-center inline-block">
                                                    {ele.name}
                                                </h3>
                                                <div className="text-gray-800 font-normal text-[10px] xl:text-[8px]  2xl:text-[11px] 3xl:text-[0.92rem] leading-[10px] tracking-[-0.01em] inline-block">
                                                    {ele.department}
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="flex justify-center items-center h-[50%] w-full">
                                                <Image width={150} height={50} src={ele.company_img} className="w-[70px] 2xl:w-[80px] h-[23px] 3xl:w-[100px] 3xl:h-8 " alt={ele.company_alt} />
                                            </div>
                                        </div>
                                    </div>
                                })
                            }
                        </div>
                    </div>
                </div>

                <div className="flex justify-center gap-y-4 2xl:gap-x-10 items-center gap-x-6 w-full px-4 mb-6 mt-8">
                    <Link href={
    courseData?.coursename
      ? `/discover/contact-us?course=${encodeURIComponent(courseData.coursename)}`
      : '/discover/contact-us'
  }>
                        <button className="w-36 h-9  2xl:w-[12rem] 2xl:h-9 2xl:text-{1rem] py-2 rounded-lg font-medium text-[0.8rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem] flex justify-center items-center
                            shadow-md transition bg-[#2a619d] text-white hover:bg-white hover:text-[#2a619d]
                            border-[#2a619d] border">
                            Enroll Now
                        </button>
                    </Link>
                    <Link href="/forms/freedemo">
                        <button className="w-36   h-9 2xl:w-[12rem] 2xl:h-9 2xl:text-[1rem] py-2 rounded-lg font-medium text-[0.8rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem] flex text-center  justify-center items-center
                            shadow-md transition bg-[#eaeff5] text-[#FE543D] border-[#FE543D] hover:bg-[#FE543D] border
                            hover:text-white">
                            Book&nbsp;a&nbsp;Free&nbsp;Demo
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}