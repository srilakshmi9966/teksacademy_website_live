import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { IoStar } from 'react-icons/io5'
import WebinarForm from '../forms/Webinarform'
const Insurance = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/bfsiimages/Insurance.png'
import Banking from '../../assets/Banking.webp'
const Financial = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/bfsiimages/Financial.png'
const pmp_image_1 = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/pmp/pmp_image_1.webp'
const pmp_image_2 = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/pmp/pmp_image_2.webp'
const pmp_image_3 = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/pmp/pmp_image_3.webp'
const correcticon = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/correcticon.webp";



const Bfsicoursepagebanner = ({ courseData }) => {
    return (
        <div className="xs:bg-[url('https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/banner_img.webp')] bg-cover bg-center">
            <div className="py-4 lg:py-10 3xl:py-10  from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center">
                {/* Main Container */}
                <div className="main_container flex xs:flex-col xl:flex-row w-full justify-between mb-6 xs:p-5 lg:p-0 ">
                    <div></div>
                    <div className='text-white xl:w-[65%] '>
                        <div key={courseData?.id}>
                            <div className="flex items-center space-x-1 text-[0.68rem] 2xl:text-base 3xl:text-lg">
                                <span className="font-medium">{courseData?.Rating}</span>
                                <span className="flex flex-row items-center">
                                    <IoStar className="text-[#FCD503]" />
                                    <IoStar className="text-[#FCD503]" />
                                    <IoStar className="text-[#FCD503]" />
                                    <IoStar className="text-[#FCD503]" />
                                    <IoStar className="text-[#FCD503]" />
                                </span>
                                <span className="2xl:text-[11px] 3xl:text-[0.9rem] font-light">
                                    {courseData?.Reviews}
                                </span>
                            </div>

                        </div>
                        <div className="mt-4 xl:w-[83%] lg:w-[70%]">
                            <h1 className="text-xl 2xl:text-4xl 3xl:text-[36px] font-bold leading-loose">
                               {courseData.Development_Course}
                            </h1>
                        </div>
                        {courseData.coursename === 'BFSI-Course' ? (
                            // BFSI content
                            <div className='flex xl:pt-6 xs:pt-3 gap-8'>
                                <div>
                                    <Image
                                        className='xs:w-10 h-10 lg:w-16 lg:h-16 mb-3'
                                        src={Banking.src}
                                        width={80}
                                        height={40}
                                        alt='Banking'
                                    />
                                    <div className='xs:text-sm lg:text-lg'>Banking</div>
                                </div>
                                <div>
                                    <Image
                                        className='xs:w-10 h-10 lg:w-16 lg:h-16 mb-3'
                                        src={Insurance}
                                        width={60}
                                        height={40}
                                        alt='Insurance'
                                    />
                                    <div className='xs:text-sm lg:text-lg'>Insurance</div>
                                </div>
                                <div>
                                    <Image
                                        className='xs:w-10 h-10 lg:w-16 lg:h-16 mb-3'
                                        src={Financial}
                                        width={60}
                                        height={40}
                                        alt='Financial'
                                    />
                                    <div className='xs:text-sm lg:text-lg'>Savings</div>
                                </div>
                            </div>
                        ) : courseData.coursename === 'PMP-Course' ? (
                            // PMP content (replace with your PMP-specific images and labels)
                            <div className='flex xl:pt-6 xs:pt-3 gap-8'>
                                <div>
                                    <Image
                                        className='xs:w-10 h-10 lg:w-16 lg:h-16  mb-3'
                                        src={pmp_image_1}
                                        width={80}
                                        height={40}
                                        alt='Planning'
                                    />
                                    <div className='xs:text-sm lg:text-lg'>Planning</div>
                                </div>
                                <div>
                                    <Image
                                        className='xs:w-10 h-10 lg:w-16 lg:h-16   mb-3'
                                        src={pmp_image_2}
                                        width={60}
                                        height={40}
                                        alt='Execution'
                                    />
                                    <div className='xs:text-sm lg:text-lg'>Execution</div>
                                </div>
                                <div>
                                    <Image
                                        className='xs:w-10 h-10 lg:w-16 lg:h-16  mb-3'
                                        src={pmp_image_3}
                                        width={60}
                                        height={40}
                                        alt='Monitoring'
                                    />
                                    <div className='xs:text-sm lg:text-lg'>Monitoring</div>
                                </div>
                            </div>
                        ) : null}

                        <div className='flex xl:gap-x-10 pt-6'>
                            <ul className="grid lg:grid-cols-2 xs:grid-cols-1 gap-6 xl:gap-y-7 2xl:gap-y-5 3xl:gap-y-3 mt-6 lg:mt-8 3xl:mt-10">
                                {courseData?.Course_list?.length > 0 ? (
                                    courseData?.Course_list?.map((item, index) => {
                                        return (
                                            <li key={index} className="flex items-center gap-x-2">
                                                <Image
                                                    width={10}
                                                    height={10}
                                                    src={correcticon} alt="correct-tick for course banner key-points" className="w-[1.2rem] h-[1.2rem] 3xl:w-[1.6rem]  3xl:h-[1.6rem]" />
                                                <span className="text-xs xl:text-sm 3xl:text-lg">{item}</span>
                                            </li>
                                        )
                                    }
                                    )
                                ) : (
                                    <p className="text-gray-500">No courses available</p> // Fallback message
                                )}
                            </ul>

                        </div>
                        <div className="mt-6 3xl:mt-8 flex gap-y-4 md:flex-row gap-x-4 items-start justify-start sm:gap-x-4 lg:mt-8 xl:pt-4">

                            <Link
                                rel="preconnect" href={`/discover/contact-us?course=${encodeURIComponent(courseData?.coursename || '')}`}>
                                <button
                                    type="button"
                                    className="bg-[#FE543D] hover:bg-[#FE543D]  text-white text-sm 2xl:text-base 3xl:text-xl font-medium py-2 px-3 lg:py-3 lg:px-5 3xl:px-6 3xl:py-4 rounded-lg"
                                >
                                    Enroll Now
                                </button>
                            </Link>

                        </div>
                    </div>


                    <div className=' text-white flex xl:w-[30%] lg:pl-48 xs:pt-4 xl:pl-0 xl:pt-0  '>
                        <div className="bg-white rounded-2xl lg:w-2/3 xl:w-full 2xl:w-full p-4 lg:p-4 xl:p-4 2xl:p-4 3xl:p-6 lg:ml-3">
                            <div className="text-center">
                                <div className="text-xl xl:text-lg lg:text-lg pt-4 md:text-sm 3xl:text-2xl 2xl:text-md font-bold text-black">
                                    Get the syllabus and start your success journey!
                                </div>
                                <div className="text-xs 3xl:text-[0.9rem] mb-6 3xl:mt-2 3xl:mb-8">
                                </div>
                            </div>
                            <WebinarForm course={courseData?.coursename} />
                        </div>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default Bfsicoursepagebanner
