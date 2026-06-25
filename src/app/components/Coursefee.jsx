import Image from 'next/image';

const vector = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/vector.webp";
const iitguwathi = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/linkedin.webp';
const teksacademy = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy.webp';
import { IoMdCheckmarkCircle } from "react-icons/io";
import Link from "next/link";

const Coursefee = ({ courseName, cardSection }) => {
    return (
        <div className='main_container'>
            <div className='flex justify-center py-4 xl:py-10'>
                <div className="relative px-2 flex lg:mb-3 flex-col items-center">
                    <div className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[3rem] tracking-[-0.014em] flex justify-center">
                        <span className="text-[#2A619D]">Course&nbsp;</span><span className="">Fees</span>
                    </div>
                    <svg className="absolute top-8 2xl:top-10 w-full h-auto" // Increased width and height
                        viewBox="0 0 110 12">
                        <path
                            d="M0 8 Q80 -4 190 25"
                            stroke="orangered"
                            strokeWidth="0.7"
                            fill="transparent"
                            strokeLinecap="square" />
                    </svg>
                </div>
            </div>
            <div className='flex flex-col gap-6 xl:gap-0 items-center justify-center'>
                <div className='flex flex-col gap-y-6 items-center lg:flex-row lg:justify-center lg:gap-x-10'>
                    {
                        cardSection && (
                            <div className="border h-[34rem] w-[280px] md:w-[320px] lg:w-[340px] xl:w-[360px]  border-[#FE543D] rounded-xl rounded-b-2xl text-center relative shadow-[rgba(254,84,61,0.1)_0px_8px_24px,rgba(254,84,61,0.1)_0px_16px_56px,rgba(254,84,61,0.1)_0px_24px_80px]">
                                <div className="absolute top-0 left-[10%] w-[82%] h-2 bg-[#FE543D] -mt-1  rounded-lg"></div>

                                <div className='w-full h-[11%] flex items-center justify-center'>
                                    <h2 className="text-[1.25rem] lg:text-[1.375rem] xl:text-[1.6rem] font-medium text-[#FE543D] px-6" >IIT Certification Program</h2>
                                </div>

                                <div className='w-full  flex justify-center items-center border-t-2 border-b-2 border-[#2a619d] p-2'>
                                    <Image
                                        width={150}
                                        height={120}
                                        src={teksacademy} className='w-2/5' alt='teksacademy-logo' />
                                    <span className='mx-4 text-4xl font-light'>+</span>
                                    <Image
                                        width={150}
                                        height={120}
                                        src={iitguwathi} className='w-2/5' alt='iitguwathi-logo' />
                                </div>
                                <div className='px-6 w-full h-auto'>
                                    <div className='w-full '>
                                        <div className="text-2xl lg:text-3xl xl:text-4xl font-semibold pt-2 text-start px-3 text-[#2a619d]">Rs. 60,000 <span className="text-base font-light text-[#2a619d]">+ 18% GST</span></div>
                                        <div className=" text-[12px] 3xl:text-[12px] lg:text-[12px] xs:text-[10px] text-start px-3 font-light text-gray-700">*Pay in easy EMIs starting at INR 7000 per month.</div>
                                    </div>
                                    <div className="mt-4 w-full h-auto gap-y-2 flex flex-col justify-around text-left 3xl:text-[14px] xl:text-[12px]   lg:text-[12px] xs:text-xs text-gray-700">
                                        <div className="flex items-center">
                                            <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
                                            3 months 100% paid Internship
                                        </div>
                                        <div className="flex items-center">
                                            <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
                                            Advanced Certification from  IIT's
                                        </div>
                                        <div className="flex items-center">
                                            <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
                                            Guest lectures from IIT  faculty
                                        </div>
                                        <div className="flex items-center">
                                            <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
                                            Access to 20,000 + courses from top MNC's
                                        </div>
                                        <div className="flex items-center">
                                            <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
                                            Unlimited AI-driven mock interviews
                                        </div>
                                        <div className="flex items-center">
                                            <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
                                            Deadline extension of 6 months for entering TEKS Career Track & Dual Certification
                                        </div>
                                    </div>
                                </div>
                                <div className='w-full h-auto mt-2 md:mt-8 lg:mt-7 flex flex-col justify-center items-center'>
                                    <Link href={'/discover/contact-us'} className="w-52 text-sm bg-[#FE543D] text-white py-2 rounded-lg font-medium">Enroll Now</Link>
                                    <Link href={`/forms/request-call-back?course=${encodeURIComponent(courseName)}&type=advanced`} className="mt-3 w-52 text-sm border border-[#FE543D] bg-[#FE543D33] text-[#FE543D] py-2 rounded-lg font-medium">Talk to our Admission Team</Link>
                                </div>
                            </div>
                        )
                    }

                    {/* Card Section */}

                  <div className="border lg:h-[34rem] h-[36rem] pb-4 md:pb-0 w-[280px]  md:w-[320px] lg:w-[340px] xl:w-[360px] border-[#FE543D] rounded-xl rounded-b-2xl text-center relative shadow-[rgba(254,84,61,0.1)_0px_8px_24px,rgba(254,84,61,0.1)_0px_16px_56px,rgba(254,84,61,0.1)_0px_24px_80px]">

  {/* top bar */}
  <div className="absolute top-0 left-[10%] w-[82%] h-2 bg-[#FE543D] -mt-1 rounded-lg"></div>

  {/* heading with condition */}
  <div className="w-full h-[11%] flex items-center justify-center">
    {courseName === "BFSI-Course" ? (
      <h2 className="text-[1.25rem] lg:text-[1.375rem] xl:text-[1.6rem] font-medium text-[#FE543D] px-6">
        IIT Certification Program
      </h2>
    ) : (
      <h2 className="text-[1.25rem] lg:text-[1.375rem] xl:text-[1.6rem] font-medium text-[#FE543D] px-6">
        Employment Program
      </h2>
    )}
  </div>

  {/* logos section (same css as IIT card) */}
  <div className="w-full flex justify-center items-center border-t-2 border-b-2 border-[#2a619d] p-2">
    <Image
      width={150}
      height={120}
      src={teksacademy}
      className="w-2/5"
      alt="teksacademy-logo"
    />
  </div>

  {/* price + content */}
  <div className="px-6 w-full h-auto">
    <div className="w-full">
      <div className="text-2xl lg:text-3xl xl:text-4xl font-semibold pt-2 text-start px-3 text-[#2a619d]">
        Rs. 38,000{" "}
        <span className="text-base font-light text-[#2a619d]">
          + 18% GST
        </span>
      </div>

      <div className="text-[12px] 3xl:text-[12px] lg:text-[12px] xs:text-[10px] text-start px-3 font-light text-gray-700">
        *Pay in easy EMIs starting at INR 7000 per month.
      </div>
    </div>

    {/* features (UNCHANGED content) */}
    <div className="mt-4 w-full h-auto gap-y-2 flex flex-col justify-around text-left 3xl:text-[14px] xl:text-[12px] lg:text-[12px] xs:text-xs text-gray-700">
      <div className="flex items-center">
        <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
        Intensive {courseName} curriculum covering basic to advanced concepts
      </div>

      <div className="flex items-center">
        <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
        100+ Live {courseName} classes, Lifetime access
      </div>

      {(courseName !== "BFSI-Course" && courseName !== "PMP-Course") && (
        <div className="flex items-center">
          <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
          20+ capstone {courseName} projects & 1000+ coding problems and assessments
        </div>
      )}

      <div className="flex items-center">
        <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
        Access to 20,000 + courses from top MNC's
      </div>

      <div className="flex items-center">
        <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
        Unlimited AI-driven mock interviews
      </div>

      <div className="flex items-center">
        <IoMdCheckmarkCircle className="flex-shrink-0 w-5 h-5 mr-2 text-[#FE543D]" />
        50+ mock interviews with dedicated career coaches
      </div>
    </div>
  </div>

  {/* buttons (same spacing as IIT card) */}
  <div className="w-full h-auto mt-2 md:mt-4 lg:mt-7 flex flex-col justify-center items-center">
    <Link
      href="/discover/contact-us"
      className="w-52 text-sm bg-[#FE543D] text-white py-2 rounded-lg font-medium"
    >
      Enroll Now
    </Link>

    <Link
      href={`/forms/request-call-back?course=${encodeURIComponent(
        courseName
      )}&type=post-graduation`}
      className="mt-3 w-52 text-sm border border-[#FE543D] bg-[#FE543D33] text-[#FE543D] py-2 rounded-lg font-medium"
    >
      Talk to our Admission Team
    </Link>
  </div>
</div>

                </div>
                {/* Centered Buttons Below */}
                <div className="w-full mt-4 lg:mt-8 xl:mt-10 flex px-8 md:px-0 flex-col justify-center gap-y-5 items-center md:gap-x-20 pb-10 lg:flex-row">
                    <Link href={`/forms/request-call-back?course=${encodeURIComponent(courseName)}`} className="w-4/5 px-6 lg:py-3 sm:w-2/3 md:w-52 md:px-0 py-2 rounded-lg font-medium text-[0.9rem] 
                        shadow-md transition bg-[#2a619d] text-[#fff] border-[#2a619d] hover:bg-[#fff] 2xl:text-[1rem] 3xl:text-[1rem]
                        border hover:text-[#2a619d] text-center">
                        Request Call Back
                    </Link>
                    {/* <button className=" w-4/5 sm:w-2/3 lg:py-3 md:w-52 h-10 py-1 rounded-lg font-medium text-[0.9rem] 
                        shadow-md transition bg-[#FE543D] text-[#fff] border-[#FE543D] hover:bg-[#fff]  2xl:text-[0.8rem] 3xl:text-[1rem] 2xl:w-[13rem] 2xl:h-12
                        border hover:text-[#FE543D] text-center">
                        Booking a Free Webinar
                    </button> */}
                </div>
            </div>
        </div>
    )
}
export default Coursefee;