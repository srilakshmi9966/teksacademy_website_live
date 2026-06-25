import Partners from '@/app/components/Partners';
import Bsficoursepagebanner from '../../components/Bfsicoursepagebanner'
import Partnershiptabs from '@/app/components/Partnershiptabs';
import Excel from '@/app/components/Excel';
import Nutshell from '@/app/components/Nutshell'
import Hiringcompanies from '@/app/components/Hiringcompanies'
import Coursefee from '@/app/components/Coursefee'
import Accordian from '@/app/components/Accordian'
import MostSearchedTerms from '@/app/components/MostSearchedTerms'
import Link from 'next/link';
import { MdLibraryBooks } from "react-icons/md";
import { GrFormSchedule } from "react-icons/gr";
import { VscFileSubmodule } from "react-icons/vsc";
import { BsFillQuestionSquareFill } from "react-icons/bs";
import { MdOutlinePerson2 } from "react-icons/md";
import { BiSolidBank } from "react-icons/bi";
import { RiGuideFill } from "react-icons/ri";
export const metadata = {
  title: "Certified BFSI Course with 100% Placement assistance at Teks",
  description:
    "Join the best BFSI training that blends real-world case studies, industry skills, and expert-led modules in banking operations, insurance, and financial markets.",
};
export default function BSFI() {
  const BFSIFAQs = [
    {
      title: "What is a BFSI course?",
      content:
        "It's a training program designed to teach you about the banking, financial services, and insurance industries.",
    },
    {
      title: "Who should take this BFSI course?",
      content:
        "Anyone looking to start or advance their career in banking, finance, or insurance, including freshers and working professionals.",
    },
    {
      title: "What does BFSI mean?",
      content:
        "BFSI stands for Banking, Financial Services, and Insurance.",
    },
    {
      title: "What topics are covered in the BFSI curriculum?",
      content:
        "You'll learn about how banks work, different financial products, investments, insurance basics, managing risks, and industry rules.",
    },
    {
      title: "Will this course help me get a job in finance?",
      content:
        "Yes, this course aims to give you the skills needed to find various jobs in banks, financial firms, and insurance companies.",
    },
    {
      title: "What are the requirements to join this BFSI course?",
      content:
        "A bachelor's degree is usually preferred, but keen interest in finance is also highly valued.",
    },
    {
      title: "What kind of jobs can I get after this course?",
      content:
        "Common roles include Financial Analyst, Credit Officer, Customer Relations, Insurance Advisor, and various positions in bank operations.",
    },
    {
      title: "Is this BFSI course good for beginners?",
      content:
        "Yes, it's designed to build a strong foundation for those new to the finance world.",
    },
    {
      title: "How long does the BFSI course take to complete?",
      content:
        "The course duration is [Insert Course Duration Here - e.g., 3 months, 6 months, 80 hours], offering focused and effective learning.",
    },
    {
      title: "Is there help with finding a job after the course?",
      content:
        "Yes, support is provided for job searching, including help with resumes and interview practice.",
    },
    {
      title: "What makes this BFSI course different from others?",
      content:
        "It offers training by industry experts, practical learning through real-world examples, and up-to-date content.",
    },
    {
      title: "Will I learn about new financial technologies (FinTech)?",
      content:
        "Yes, the course includes sections on FinTech to keep you updated on digital changes in the industry.",
    },
    {
      title: "Do I get a certificate after finishing the course?",
      content:
        "Yes, you will receive a course completion certificate.",
    },
    {
      title: "Is this course offered online or in person?",
      content:
        "This course is available [online/in person/both online and in person] for flexible learning.",
    },
    {
      title: "How will this course help me understand stock markets and investments?",
      content:
        "You will gain a clear understanding of how financial markets work and different investment options.",
    },
    {
      title: "Does the course cover different types of insurance?",
      content:
        "Yes, it covers both life and general insurance, and how the insurance industry is regulated.",
    },
    {
      title: "What kind of hands-on training is included?",
      content:
        "The course uses real-life case studies and practical exercises to help you apply what you learn.",
    },
    {
      title: "Can this course help me prepare for other financial exams?",
      content:
        "While not directly for specific exams, the strong foundation you gain will be very helpful if you plan to take other industry certifications.",
    },
    {
      title: "What is the typical class size?",
      content:
        "Class sizes are kept manageable to ensure everyone gets enough personal attention and interaction.",
    },
    {
      title: "How do I sign up for this BFSI course?",
      content:
        "You can enroll through our website, contact our team, or fill out the inquiry form on this page to get more details.",
    },
  ];

  const BFSIKeywords = [
    "banking & insurance course",
    "banking and finance course with placement",
    "banking courses with placement",
    "banking finance and insurance courses",
    "banking financial services and insurance course",
    "bfsi banking course",
    "bfsi certification courses",
    "bfsi course",
    "bfsi training program",
    "certificate programme in banking finance and insurance",
    "best bfsi course in hyderabad",
    "banking financial services and insurance course in hyderabad"
  ];
  const courseData = {
    Rating: "4.8",
    Reviews: "512 Reviews",
    coursename: "BFSI-Course",
    Development_Course:
      " Banking, Financial Services, & Insurance Course with 100% Placement Assistance",
    Course_list: [
      "Learn core concepts of Banking, Securities, and Insurance",

      "Gain practical knowledge through real-time case studies",

      "Understand Mutual Funds, Risk Management & Digital Banking",

      "Explore Financial Planning, Derivatives & Legal Compliance",

      "Get certified by India’s top financial institutions",

      "Crack BFSI job roles with career support & mock interviews",
    ],
  };
  return (
    <>
      <div>
        <Bsficoursepagebanner courseData={courseData} />
        <Partners />
      </div>
      <section className="section">
        <ul>
          <li>
            {/* <Partnershiptabs /> */}
          </li>
          <li>
            <div className="flex flex-col py-16  main_container mx-auto ">
              <div>
                <h3 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-4 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Best  Banking, Financial Services & Insurance(BFSI)<br></br><span className='text-[#2a619d]'>Training with Job Assistance!</span> 
                </h3>
              </div>
              <div>
                <div className="main_container text-justify pt-4 xs:pl-4 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  This comprehensive program is tailored for students and fresh graduates
                  aiming to launch a successful career in the BFSI sector. It not only
                  builds a strong foundation in core banking and financial concepts but
                  also sharpens essential soft skills and enhances interview readiness,
                  making learners industry-ready from day one.
                </div>
                <div className='grid lg:grid-cols-2 gap-y-2 pt-8 main_container'>
                <div className='flex pt-3  xs:pl-3 lg:pl-0'>
                  <div ><MdLibraryBooks className='lg:w-12 lg:h-12 border xs:w-8 xs:h-8 rounded-full text-[#2a619d] p-2 border-[#2a619d]' /></div>
                  <div className='flex flex-col '>
                    <span className='pl-3 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Live & Recorded Classes </span>
                    <span className='pl-3 font-light text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Attend live sessions or learn at your convenience.</span>
                  </div>
                </div>

                <div className='flex pt-3 xs:pl-3 lg:pl-0'>
                  <div ><BiSolidBank className='lg:w-12 lg:h-12  xs:w-8 xs:h-8  text-[#2a619d] border  rounded-full p-2 border-[#2a619d]' /></div>
                  <div className='flex flex-col '>
                    <span className='pl-3 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>One-on-One Mentorship </span>
                    <span className='pl-3 font-light text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Get personal guidance from industry experts.</span>
                  </div>
                </div>

                <div className='flex pt-3 xs:pl-3 lg:pl-0'>
                  <div ><GrFormSchedule className='lg:w-12 lg:h-12  xs:w-8 xs:h-8 rounded-full text-[#2a619d] border border-r-2 p-2 border-[#2a619d]' /></div>
                  <div className='flex flex-col '>
                    <span className='pl-3 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Industry-Relevant Curriculum  </span>
                    <span className='pl-3 font-light text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Aligned with current BFSI trends and practices.</span>
                  </div>
                </div>

                <div className='flex pt-3 xs:pl-3 lg:pl-0'>
                  <div ><VscFileSubmodule className='lg:w-12 lg:h-12  xs:w-8 xs:h-8  text-[#2a619d] border  rounded-full p-2 border-[#2a619d]' /></div>
                  <div className='flex flex-col '>
                    <span className='pl-3 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>BFSI-Focused Modules</span>
                    <span className='pl-3 font-light text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Deep dive into core banking and financial topics. </span>
                  </div>
                </div>
                <div className='flex pt-3 xs:pl-3 lg:pl-0'>
                  <div ><BiSolidBank className='lg:w-12 lg:h-12  xs:w-8 xs:h-8  text-[#2a619d] border  rounded-full p-2 border-[#2a619d]' /></div>
                  <div className='flex flex-col '>
                    <span className='pl-3 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Expert Faculty (Ex-Bankers) </span>
                    <span className='pl-3 font-light text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Learn from experienced banking professionals </span>
                  </div>
                </div>
                <div className='flex pt-3 xs:pl-3 lg:pl-0'>
                  <div ><MdLibraryBooks className='lg:w-12 lg:h-12  xs:w-8 xs:h-8  text-[#2a619d] border  rounded-full p-2 border-[#2a619d]' /></div>
                  <div className='flex flex-col '>
                    <span className='pl-3 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Soft Skills Training</span>
                    <span className='pl-3 font-light text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Improve communication and workplace behavior. </span>
                  </div>
                </div>
                <div className='flex pt-3 xs:pl-3 lg:pl-0'>
                  <div ><MdOutlinePerson2 className='lg:w-12 lg:h-12  xs:w-8 xs:h-8  text-[#2a619d] border  rounded-full p-2 border-[#2a619d]' /></div>
                  <div className='flex flex-col '>
                    <span className='pl-3 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Personality Development</span>
                    <span className='pl-3 font-light text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Build confidence and a professional image </span>
                  </div>
                </div>
                <div className='flex pt-3 xs:pl-3 lg:pl-0'>
                  <div ><RiGuideFill className='lg:w-12 lg:h-12  xs:w-8 xs:h-8  text-[#2a619d] border  rounded-full p-2 border-[#2a619d]' /></div>
                  <div className='flex flex-col '>
                    <span className='pl-3 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>NISM Aligned Guidance  </span>
                    <span className='pl-3 font-light text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>Get ready for BFSI roles with NISM-modelled learning. </span>
                  </div>
                </div>
               
                </div>
               
              </div>
            </div>
          </li>
          <li>
            <div className="main_container mx-auto flex flex-col lg:flex-row items-center py-16 gap-4">
              {/* Left Side Content */}
              <div className="lg:w-full text-left ">
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-4 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Certified BFSI Course with Placement – Learn Banking, Finance & Insurance. <br />
                </h2>
                <div className="text-justify  mt-4 xs:pl-4 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Teks Academy offers a Certified BFSI Professional Course designed to launch
                  your career in the banking, financial services and insurance (BFSI) sector
                  in just 6 months. This unique program is offered in collaboration with IIBF,
                  NISM, and NIA, the three most reputed institutions in financial education.
                  If you're looking for the best banking courses with placement, this course
                  stands out with a curriculum that spans across Indian banking systems,
                  financial markets, and core insurance fundamentals. Gain job-ready knowledge
                  that aligns with real industry roles — from banking operations to investment
                  products and risk management practices
                </div>

                <div className="w-full flex justify-center lg:pl-8 2xl:pl-0 pt-4">
                  <Link
                    href={`/forms/request-call-back${courseData === false
                        ? ""
                        : `?course=${encodeURIComponent(courseData.coursename)}`
                      }`}
                  >
                    <div className="lg:px-8 2xl:px-1 px-7 pt-3">
                      <button
                        className="bg-[#FE543D]  text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9 
                       2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                   rounded-lg flex justify-center items-center font-normal"
                      >
                        Request Call Back
                      </button>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </li>
          <li>
            <Excel />
          </li>
          <li>
            <Nutshell courseData={courseData} />
          </li>
          <li>
            {/* paragraph 2 */}
            <div className="main_container flex flex-col py-16 gap-4  mx-auto ">
              <div>
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-4 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Top BFSI Course in Hyderabad
                  <br></br>
                  Get into an Industry-Backed Curriculum
                </h2>
              </div>
              <div className="text-justify  mt-4 xs:pl-4 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                This banking financial services and insurance course in Hyderabad
                is ideal for freshers and graduates who want to enter the BFSI
                industry confidently. The program includes 15 in-depth modules
                covering Digital Banking, Core Banking Functions, Mutual Funds,
                Derivatives, Financial Planning, Life & General Insurance, and
                Legal Aspects of Banking. You will be exposed to units like
                cybersecurity in banking, insurance claims and reinsurance, and
                securities market operations. The curriculum is developed by
                experts to see to it that you are taking in skills that are not
                purely theoretical but practically applicable-the kinds of skills
                that can land you jobs in banks, NBFCs, stock markets, and insurance companies
              </div>
              <div className="w-full flex justify-center  pt-4">
                <Link
                  href={`/discover/contact-us?course=${encodeURIComponent(
                    courseData?.coursename || ""
                  )}`}
                >
                  <div className="lg:px-8 2xl:px-1 px-7">
                    <button
                      className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9
                       2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                   rounded-lg flex justify-center items-center font-normal"
                    >
                      Contact Us
                    </button>
                  </div>
                </Link>
              </div>
            </div>
          </li>
          {/* <li>
           <Workingprofessinal courseData={courseData} />
           </li> */}
          <li>
            <Hiringcompanies courseData={courseData} />
          </li>
          <li>
            {/* paragraph 3*/}
            <div className="main_container flex flex-col py-16 gap-4  mx-auto ">
              <div>
                <h3 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-4 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  BFSI Course with Placement Support – Build a Future-Ready Career
                  <br />
                </h3>
              </div>
              <div className="text-left text-xl ">
                <div className="text-justify  mt-4 xs:pl-4 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">

                  What makes this the top choice for BFSI course seekers is its holistic
                  approach to education — combining expert training, certification, and
                  placement assistance. Students receive personalized career guidance,
                  resume-building support, and mock interview preparation. With strong
                  hiring connections in banking, insurance, and securities firms, Teks
                  Academy ensures you’re not just trained — you're placed. Whether your
                  goal is to become a bank officer, financial planner, insurance advisor,
                  or capital market executive, this banking course with placement is
                  your proven path to success in India’s fastest-growing financial sector.
                </div>
              </div>
              <div className="flex justify-start items-center  lg:pl-0 pt-4 xs:pl-4 md:pl-6 ">
                <Link
                  href={`/forms/syllabus?course=${encodeURIComponent(
                    courseData.coursename || ""
                  )}`}
                >
                  <button
                    className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9
                        2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                    rounded-lg flex justify-center items-center font-normal"
                  >
                    Download&nbsp;Syllabus
                  </button>
                </Link>
              </div>
            </div>
          </li>
          <li>
            {" "}
            <Coursefee courseName={courseData.coursename} cardSection={false} />
          </li>
          <li>
            <Accordian data={BFSIFAQs} />
          </li>
          <li>
            <MostSearchedTerms
              course="banking financial services and insurance course"
              terms={BFSIKeywords}
            />
          </li>
        </ul>
      </section>
    </>
  )
}


