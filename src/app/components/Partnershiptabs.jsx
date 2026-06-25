import Image from "next/image";
const iitguwathi =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/IIT_Logo.webp";
const teksacademy =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy.webp";
const iitcollegeimage =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/iit_guwathi.webp";

import { RxCross1 } from "react-icons/rx";
const Partnershiptabs = () => {
  // const [activeTab, setActiveTab] = useState("About The Course"); // Default active tab
  // Tab content based on active tab
  // const renderContent = () => {
  //     switch (activeTab) {
  //         case "About The Course":
  return (
    <div className="main_container">
      <div className="flex flex-col items-center pb-2 lg:pb-4 2xl:pb-10 3xl:pb-10 lg:py-8">
        <div className="relative px-2 xl:my-4 flex flex-col items-center">
          <div className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[3rem] tracking-[-0.014em] flex flex-col items-center justify-center">
            <div className="h-4 lg:h-12">
              <span className="h-auto">
                The&nbsp;Teks&nbsp;Academy&nbsp;and&nbsp;
              </span>
              
            </div>
            <div>
              <span className="text-[#2A619D] h-auto">
                IITGuwahati partnership
              </span>
            </div>
          </div>
          <svg
            className="absolute top-10 lg:top-20 w-3/6 h-auto" // Increased width and height
            viewBox="0 0 110 12"
          >
            <path
              d="M0 11 Q80 2 190 22"
              stroke="orangered"
              strokeWidth="0.3"
              fill="transparent"
              strokeLinecap="square"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:mt-10 lg:gap-x-3 xl:gap-x-12 mt-6 lg:grid-cols-2">
          <div className="flex justify-center xl:justify-end items-center">
            {" "}
            {/* Added flex and justify-center */}
            <Image
              width={600}
              height={400}
              src={iitcollegeimage}
              alt="IIT Guwahati main gate image"
              className="h-[10rem] w-[18rem] lg:h-[16rem] lg:w-[34rem] xl:h-[24rem] 3xl:w-[40rem] 3xl:h-[24rem] 2xl:w-[34rem] 2xl:h-[20rem]  rounded-lg shadow-sm"
            />
          </div>
          <div className="w-[98%] md:w-[86%] lg:w-[100%] xl:w-[90%] 2xl:w-[78%] mx-auto lg:mx-0 text-[#1A1A1A]">
            <div className="text-justify 3xl:tracking-[-0.030em]  xs:pl-4 3xl:leading-8 font-light tracking-[-0.020em] xl:leading-6 sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
              Teks Academy is now an official training partner of
             , bringing IIT excellence within your reach. This
              prestigious collaboration offers students advanced, AI-infused
              training, expert-led sessions, and industry-recognized
              certification. Enjoy IIT Guwahati campus exposure, guest lectures,
              exclusive hackathons, and a grand graduation ceremony at IIT
              Guwahati. Get an official admission letter, ID card, and alumni
              status, connecting you with top professionals. Elevate your career
              with IIT-backed credibility and limitless opportunities. Why wait?
              Enroll today at Teks Academy and be part of the IIT community!
            </div>
            <div className="flex flex-col justify-center xs:flex-row mt-3  gap-x-2">
              <Image
                width={200}
                height={300}
                src={teksacademy}
                className="w-28 h-8  lg:h-9 lg:w-[8.25rem] xl:h-10 xl:w-[10rem] 2xl:h-12 2xl:w-[14rem]"
                alt="teksacademy logo"
              />
              <RxCross1 className="mt-5 text-[#52525B]  text-xl" />
              <Image
                width={200}
                height={300}
                src={iitguwathi}
                className="w-28 h-8 lg:h-9 lg:w-[8.25rem] xl:h-10 xl:w-[10rem] 2xl:h-12 2xl:w-[11rem]"
                alt="iitguwathi logo"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  //         case "Curriculum":
  //             return (
  //                 <div className="flex flex-col gap-y-5 text-center">
  //                     <h2 className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] leading-[48px] tracking-[-0.014em] text-center text-[#2A619D]">Curriculum Overview</h2>
  //                     <div className='font-light text-base flex-grow flex-1 lg:text-xl lg:leading-[30px] lg:tracking-[0.01em]'>This course covers a range of topics including AI,, and Data Science.</div>
  //                 </div>
  //             );
  //         case "E&ICT Academy, IITG":
  //             return (
  //                 <div className="flex flex-col gap-y-5 text-center">
  //                     <h2 className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] leading-[48px] tracking-[-0.014em] text-center text-[#2A619D]">About E&ICT Academy</h2>
  //                     <div className='font-light text-base flex-grow flex-1 lg:text-xl lg:leading-[30px] lg:tracking-[0.01em]'>E&ICT Academy, IIT Guwahati, is a government initiative to train professionals.</div>
  //                 </div>
  //             );
  //         case "Course Journey":
  //             return (
  //                 <div className="flex flex-col gap-y-5 text-center">
  //                     <h2 className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] leading-[48px] tracking-[-0.014em] text-center text-[#2A619D]">Course Journey</h2>
  //                     <div className='font-light text-base flex-grow flex-1 lg:text-xl lg:leading-[30px] lg:tracking-[0.01em]'>Start with fundamentals, move to advanced concepts, and complete industry projects.</div>
  //                 </div>
  //             );
  //         case "Benefits":
  //             return (
  //                 <div className="flex flex-col gap-y-5 text-center">
  //                     <h2 className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] leading-[48px] tracking-[-0.014em] text-center text-[#2A619D]">Key Benefits</h2>
  //                     <div className='font-light text-base flex-grow flex-1 lg:text-xl lg:leading-[30px] lg:tracking-[0.01em]'>Hands-on learning, industry mentors, and IITG certification.</div>
  //                 </div>
  //             );
  //         case "Plans":
  //             return (
  //                 <div className="flex flex-col gap-y-5 text-center">
  //                     <h2 className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] leading-[48px] tracking-[-0.014em] text-center text-[#2A619D]">Available Plans</h2>
  //                     <div className='font-light text-base flex-grow flex-1 lg:text-xl lg:leading-[30px] lg:tracking-[0.01em]'>Flexible pricing options for different course durations.</div>
  //                 </div>
  //             );
  //         case "FAQ":
  //             return (
  //                 <div className="flex flex-col gap-y-5 text-center">
  //                     <h2 className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] leading-[48px] tracking-[-0.014em] text-center text-[#2A619D]">Frequently Asked Questions</h2>
  //                     <div className='font-light text-base flex-grow flex-1 lg:text-xl lg:leading-[30px] lg:tracking-[0.01em]'>Find answers to common questions about the program.</div>
  //                 </div>
  //             );
  //         default:
  //             return (
  //                 <div className="flex flex-col gap-y-5 text-center">
  //                     <div>{activeTab} Content goes here.</div>
  //                 </div>
  //             );
  //     }
  // };
  // return (
  //     <div className='container_width py-6'>
  //         <div className="w-11/12 2xl:w-[94%]  mx-auto">
  //             <div className="">

  //                 <div className="scroll_tabs xl:mt-6 flex flex-col xl:flex-row xl:justify-center xl:gap-x-14 items-center gap-y-2">
  //                     <div className="bg-white border-[#4D5756] border-solid border-[0.5px] w-11/12 px-[0.625rem] lg:px-5 items-center h-[3rem] sm:h-[3rem]  rounded-full overflow-x-auto whitespace-nowrap flex justify-between gap-x-1 scrollbar-hide">
  //                         {[
  //                             "About The Course",
  //                             "Curriculum",
  //                             "E&ICT Academy, IITG",
  //                             "Course Journey",
  //                             "Benefits",
  //                             "Plans",
  //                             "FAQ",
  //                         ].map((tab) => (
  //                             <button
  //                                 key={tab}
  //                                 onClick={() => setActiveTab(tab)}
  //                                 className={`rounded-full flex text-[12px] py-1 px-2  justify-center items-center  font-medium transition-all duration-300 ${activeTab === tab
  //                                     ? "bg-[#2A619D] text-white shadow-md"
  //                                     : "bg-white text-[#4D5756]  hover:bg-gray-200"
  //                                     }`}
  //                             >
  //                                 {tab}
  //                             </button>
  //                         ))}
  //                     </div>
  //                     <button className='bg-[#FE543D] text-white text-[12px] lg:text-[16px] p-2 lg:px-4 lg:py-3 w-fit rounded-lg flex justify-center items-center'>Download&nbsp;Syllabus</button>
  //                 </div>

  //                 <div>{renderContent()}</div>
  //             </div>
  //         </div>
  //     </div>
  // );
};
export default Partnershiptabs;
