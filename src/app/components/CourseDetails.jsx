'use client'
import  { useState } from 'react';

import Image from "next/image"
const Thumbimg = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/Thumbimg.webp';
const badge = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/badge.webp';
const emoji = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/emoji.webp';
const idea = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/idea.webp';

const python = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp';
const fullstack = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp';
const data_science = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp';
const data_analytics = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_analytics.webp';
const BIM = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp';
const revit = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp';
const auto_cad = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/auto_cad.webp';
const aws_dev = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp';

// import FullReloadLink from './Utils';
import Batch from '../batch';
import Link from 'next/link';
const CourseDetails = ({courselist}) => {
      const [isbatchOpen, setIsbatchOpen] = useState(false);
      const [selectedCourse, setSelectedCourse] = useState(null);
      const [selectedBranch,setSelectedBranch] = useState(null)
  
    return (
      <>
        <div className='main_container mx-auto'>
            <div className='w-11/12 mx-auto'>
                <div className="h-fit  pyt-10 flex flex-col">
                    {/* <div className="relative w-full 2xl:mt-10 2xl:mb-9 lg:mb-10 xs:mb-1 flex flex-col  items-center"> {/* heading */}
                        {/* <div className=" font-semibold text-[1rem] sm:text-[1.3rem] xs:text-[1.2rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] leading-[48px] tracking-[-0.014em]  pt-5">
                            <div className="flex justify-center items-center ">Course&nbsp;Offered</div>
                        </div>
                    </div>  */}
                     <div className="w-full flex flex-col xl:py-6 py-3 items-center">
            <div className="relative my-4 2xl:mt-[2.5rem] w-fit px-2 flex flex-col items-center">
              <div className="text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] md:text-[1.5rem] xs:text-[1.4rem] font-semibold leading-[48px] tracking-[-0.014em] flex">
                <span className="">Course&nbsp;</span><span className="text-[#2A619D]">Offered</span>
              </div>
              <svg className="absolute top-8 w-full h-auto" // Increased width and height
                viewBox="0 0 110 12">
                <path
                  d="M0 10 Q80 -4 190 27"
                  stroke="orangered"
                  strokeWidth="0.6"
                  fill="transparent"
                  strokeLinecap="square" />
              </svg>
            </div>
          </div>

                    {/* content  */}
                    {/* <div>
                        <div className='details_subheading text-[14px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem</div><div className='details_subheading text-[14px]'>Ipsum has been the industry's standard dummy</div>
                    </div> */}
                </div> {/* cards */}
                <div className='flex justify-center items-center pt-2 py-12'>
                    <div className='grid xl:grid-cols-3  2xl:grid-cols-4 lg:grid-cols-2 items-center justify-center 2xl:gap-x-1  2xl:gap-y-4 xl:gap-y-8 xl:gap-x-4  lg:gap-x-7 md:pl-5 sm:pl-4 sm:pr-4 lg:pl-0 md:pr-5 lg:pr-0 lg:p-0 lg:gap-y-10 sm:gap-x-4 sm:gap-y4 md:gap-y-4 xs:gap-y-4 xs:grid-cols-1 md:grid-cols-1'>
                      {/* {console.log(courselist,'fsdkfjsdfsfsd')} */}
                       {courselist.map((colist)=>{

                      
                            return (
                              <div
                                key={colist?.id}
                                className=" relative border border-white rounded-xl shadow-lg bg-white  3xl:w-full h-96 3xl:h-[390px]   2xl:h-[390px] 2xl:w-full xl:h-[390x] lg:h-[355px] md:h-[364px] xs:h-[380px]"
                              >
                                {/* <div className='details_vector w-16 '><img
                                    src={card.vectorimg}
                                    alt='vector Img' />
                                </div> */}
                                <div className="h-24 justify-start items-start p-4 2xl:p-4 flex">
                                  <div className="p-5 h-18 w-18 lg:h-16 lg:w-16 3xl:h-[86px] 3xl:w-[86px]  xs:h-16 xs:w-16 md:h-16 md:w-16 flex bg-[#eaeff5]  justify-start items-start float-left rounded-full ">
                                    <Image
                                      width={100}
                                      height={100}
                                      src={colist?.vectorimg}
                                      alt="courses"
                                      className="w-auto h-auto"
                                    />
                                  </div>
                                </div>
                                <div className="pl-4 pr-2 3xl:pl-4">
                                  <div className="font-semibold inline-block 2xl:mt-0 3xl:mt-5 2xl:py-0">
                                    {colist?.course}
                                  </div>
                                  <div className="lg:w-full 2xl:p-1   lg:text-[0.8rem] xs:text-[0.9rem] 3xl:text-[0.87rem] text-justify">
                                    {colist?.course_content}
                                  </div>
                                </div>
                                <Link
                                  rel="preconnect"
                                  href={colist?.courselink}
                                >
                                  <button
                                    className="2xl:text-[16px] 3xl:text-[18px] xl:text-[17px] lg:text-[18px] md:text-[17px] xs:text-[16px]  xl:rounded-md lg:rounded-md xs:rounded-md
                                         text- 2xl:p-4  lg:pl-4  xl:pl-4 xl:pt-0.5 md:pl-4 xs:pl-4 "
                                  >
                                    Read More ...
                                  </button>{" "}
                                </Link>
                                <div className="flex absolute left-3.5 3xl:bottom-2 3xl:pl-0">
                                  <div className="carrer-gradient-border justify-between 2xl:space-y-3 xl:space-y-3 bg-[#2A619D] rounded 3xl:p-0.8 3xl:pt-1 2xl:p-1 xl:p-0.5  xl:pt-1.5 lg:p-1 md:p-1.5 sm:p-1 xs:p-0.5">
                                    <div className=" flex 3xl:gap-x-14 2xl:gap-x-0.5 xl:gap-x-4 lg:gap-x-2 justify-center items-center md:gap-x-6 sm:gap-x-4 xs:gap-x-2 ">
                                      <div>
                                        <div className="font-normal 2xl:text-[16px] xl:text-[14px] 3xl:text-[17px] lg:text-[17px]  md:text-[18px] xs:text-[17px] text-white 3xl:pl-2 3xl:pt-1 lg:pt-1 xl:pt-1 xl:pl-2">
                                          {colist?.coursetime}
                                        </div>
                                        <div className="font-medium text-left 2xl:text-[17px] xl:text-[16px] 3xl:text-[18px]  text-white 3xl:pl-2 xl:pl-2 xl:pb-2">
                                          {colist?.cousedate}
                                        </div>
                                      </div>
                                      <div className="pr-2 ">
                                        <button
                                          onClick={() => {
                                            setSelectedCourse(colist); // set selected course
                                            setIsbatchOpen(true); // open the modal
                                            setSelectedBranch(colist)
                                          }}
                                          className="2xl:text-[14px] lg:text-[15px] xs:text-[13px] border border-[#FE543D] bg-[#FE543D] xl:rounded-md lg:rounded-md xs:rounded-md
                                         text-white  2xl:p-1.5 lg:p-1.5 xs:p-2 3xl:p-2  md:p-2 md:text-[16px] 3xl:mb-0 md:mb-3 xs:mb-3  font-semibold"
                                        >
                                          Enquiry Now
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                       })}
                    </div>
                </div>
            </div>
        </div>
        {/* Batch Modal rendered at root level to fix fixed positioning */}
        {isbatchOpen && <Batch
          isOpen={isbatchOpen}
          onClose={() => setIsbatchOpen(false)}
          courselist={selectedCourse}
        />}
      </>
    )
}
export default CourseDetails;