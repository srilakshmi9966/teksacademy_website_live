

import Image from "next/image";
const correcticon = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/correcticon.webp";
const IIT_Logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/IIT_Logo.webp";
const microsoft = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/microsoft.webp";
import { IoStar } from "react-icons/io5";

import WebinarForm from "../forms/Webinarform";
import Link from "next/link";
const logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/linkedin.webp";

import VideoPlayer1 from "../utils/VideoPlayer1";

const Coursepagebanner = ({ courseData }) => {
  const videoData =
  
  {
    thumbnailSrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/videothumbnail.webp",
    videoSrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/videossection/video.mp4",
    altText: "HRtestimonialvideo"
  };
  return (
    <div className="xs:bg-[url('https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/banner_img.webp')] bg-cover bg-center">
      <div className="py-4 lg:py-10 3xl:py-10  from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center">
        {/* Main Container */}
        <div className="main_container mb-6 ">
          <div className="grid grid-cols-10 xl:grid-cols-12 2xl:grid-cols-10 gap-y-6 lg:gap-y-10 xl:gap-y-0">
            {/* Left Section */}
            <div key={courseData?.id} className="px-6 lg:px-0 col-span-10 lg:col-span-5 xl:col-span-4 2xl:col-span-3 text-white">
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
              <div className="mt-4">
                <h1 className="text-xl 2xl:text-4xl 3xl:text-[36px] font-bold">
                  {courseData?.Development_Course}
                </h1>
              </div>
              <div className="text-xs lg:text-sm 2xl:text-base 3xl:text-xl font-medium mt-4 lg:mt-6 xl:mt-2 2xl:mt-6 3xl:mt-8">
                In collaboration with
              </div>
              <div className="flex space-x-6 mt-3">
               <div className="bg-white flex items-center justify-center rounded-md px-6 py-4">
  <Image
    src={logo}
    width={180}
    height={60}
    alt="IIT Guwahati logo"
    className="object-contain h-8 w-auto"
  />
</div>

                <div className="bg-white flex justify-center items-center  rounded text-center">
                  <Image
                    width={100}
                    height={120}
                    src={microsoft} className="w-16 h-[1rem] xl:w-20 xl:h-[1.3rem] 3xl:w-24 3xl:h-[1.6rem] my-1 mx-[0.6rem] lg:my-2 lg:mx-3 2xl:my-3 2xl:mx-5 3xl:mx-[1.4rem]"
                    alt="microsoft-logo" />
                </div>
              </div>
              {/* <ul className="grid grid-cols-1 gap-y-4 xl:gap-y-4 2xl:gap-y-5 3xl:gap-y-6 mt-6 lg:mt-8 3xl:mt-10">
                {courseData.Course_list.map((item, index) => (
                  <li key={index} className="flex items-center gap-x-2">
                    <Image src={correcticon} alt="dfs" className="w-[1.2rem] h-[1.2rem] 3xl:w-[1.6rem] 3xl:h-[1.6rem]" />
                    <span className="text-xs xl:text-sm 3xl:text-lg">{item}</span>
                  </li>
                ))}
              </ul> */}
              <ul className="grid grid-cols-1 gap-y-4 xl:gap-y-4 2xl:gap-y-5 3xl:gap-y-3 mt-6 lg:mt-8 3xl:mt-10">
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
              <div className="mt-6 3xl:mt-8 flex gap-y-4 md:flex-row gap-x-4 items-start justify-start sm:gap-x-6 lg:mt-8 ">
                
                {/* <Link
                  rel="preconnect" href={`/discover/contact-us?course=${encodeURIComponent(courseData?.coursename || '')}`}>
                  <button
                    type="button"
                    className="bg-[#FE543D] hover:bg-[#FE543D]  text-white text-sm 2xl:text-base 3xl:text-xl font-medium py-2 px-3 lg:py-3 lg:px-5 3xl:px-6 3xl:py-4 rounded-lg"
                  >
                    Enroll Now
                  </button>
                </Link> */}

              </div>
            </div>
            <div className="col-span-10 lg:col-span-5 xl:col-span-4 flex items-center justify-center">
              <VideoPlayer1
                thumbnailSrc={videoData.thumbnailSrc}
                videoSrc={videoData.videoSrc}
                altText={videoData.altText}
              />
            </div>
            {/* Right Section - Form */}
            <div className="col-span-10 p-6  pt-3 xl:col-span-4 2xl:col-span-3 flex justify-center items-center">
              <div className="bg-white rounded-2xl lg:w-1/2 xl:w-full 2xl:w-[88%] p-4 lg:p-4 xl:p-4 2xl:p-4 3xl:p-6 lg:ml-3">
                <div className="text-center">
                  <div className="text-xl xl:text-lg lg:text-lg pt-4 md:text-sm 3xl:text-2xl 2xl:text-md font-bold text-black">
                    Get Started with Your Success Journey!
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
    </div>
  );
};
export default Coursepagebanner;
