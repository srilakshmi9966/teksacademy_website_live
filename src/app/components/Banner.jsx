
import Image from 'next/image';
import { FaArrowRightToBracket } from 'react-icons/fa6';

import { FaArrowRightLong } from "react-icons/fa6";
import VideoPlayer1 from '../utils/VideoPlayer1';
import Link from 'next/link';
const videoData =
{
  thumbnailSrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/videothumbnail.webp",
  videoSrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/videossection/video.mp4",
  altText: "HRtestimonialvideo"
};
const trophy = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/trophy-star.webp';
export default function Banner() {
  return (
    <div className="banner-background ">
      
      <div className="main_container w-full 3xl:py-8 2xl:py-6 xl:py-4 lg:py-3 py-2">
        <div className="mx-4">
          {/* Trophy Image */}
          <div className="flex flex-row items-center">
            <Image
              width={60}
              height={300}
              src={trophy}
              alt="Trophy Image"
              className="left-image  h-auto object-contain w-auto"
            />
            <h1 className="text-[0.8rem] w-full 3xl:text-xl text-white mx-1 md:mt-0 lg:mt-0 xl:mt-0 font-normal">
              Best Coaching Institute of The Year
            </h1>
          </div>
          <div className="background w-full z-30 flex justify-center items-center">
            <div className="left flex flex-col items-center justify-center w-full">
              <div className="flex items-center mt-4 lg:mt-6 3xl:mt-8">
                <div className="bg-[#FE543D] w-[32px] h-[32px] text-[1.6rem] 2xl:w-[42px] 2xl:h-[42px] 3xl:w-[56px] 3xl:h-[56px] 3xl:text-[48px] flex items-center justify-center text-white font-semibold ">
                  T
                </div>
                <div className="text-[16px] lg:text-[24px] xl:text-3xl 2xl:text-4xl  3xl:text-5xl text-white font-light lg:font-extralight ml-1 tracking-[0px]">
                  ransferring
                </div>
              </div>
              <div className="flex items-center mt-2 lg:mt-4">
                <div className="bg-[#FE543D] w-[32px] h-[32px] text-[1.6rem] 2xl:w-[42px] 2xl:h-[42px] 3xl:w-[56px] 3xl:h-[56px] 3xl:text-[48px] flex items-center justify-center text-white font-semibold ">
                  E
                </div>
                <div className="text-[16px] lg:text-[24px] xl:text-3xl 2xl:text-4xl  3xl:text-5xl text-white font-light lg:font-extralight  ml-1 tracking-[0px]">
                  xpert’s
                </div>
              </div>
              <div className="flex items-center mt-2 lg:mt-4">
                <div className="bg-[#FE543D] w-[32px] h-[32px] text-[1.6rem] 2xl:w-[42px] 2xl:h-[42px] 3xl:w-[56px] 3xl:h-[56px] 3xl:text-[48px] flex items-center justify-center text-white font-semibold ">
                  K
                </div>
                <div className="text-[16px] lg:text-[24px] xl:text-3xl 2xl:text-4xl  3xl:text-5xl text-white font-light lg:font-extralight  ml-1 tracking-[0px]">
                  nowledge&nbsp;to
                </div>
              </div>
              <div className="flex items-center mt-2 lg:mt-4">
                <div className="bg-[#FE543D] w-[32px] h-[32px] text-[1.6rem] 2xl:w-[42px] 2xl:h-[42px] 3xl:w-[56px] 3xl:h-[56px] 3xl:text-[48px] flex items-center justify-center text-white font-semibold ">
                  S
                </div>
                <div className="text-[16px] lg:text-[24px] xl:text-3xl 2xl:text-4xl  3xl:text-5xl text-white font-light lg:font-extralight  ml-1 tracking-[0px]">
                  tudents
                </div>
              </div>
              <Link rel="preconnect" href="/discover/contact-us">
                <div className="w-full flex p-0 mt-8 rounded-xl border-2 border-[#fe3d3d]
    font-medium items-center space-x-2
    xs:mt-4 sm:mt-4 md:mt-6 lg:mt-4 lg:mb-6 xl:mt-12 2xl:mt-8 3xl:mt-14 2xl:mb-8
    md:py-2 pr-8 3xl:py-3 text-[0.94rem] 3xl:text-[1.2rem] xs:py-2 sm:py-2 lg:py-2 xl:py-2 2xl:py-2">

                  <div className="w-[35%] relative overflow-hidden flex items-center rounded-s-xl h-6 lg:h-7">
                    {/* First icon - runs immediately */}
                    <div className="absolute w-full slide-animation">
                      <FaArrowRightToBracket className="text-[#fe3d3d] size-5 lg:size-6" />
                    </div>

                    {/* Second icon - starts only after 2s */}
                    <div className="absolute w-full slide-animation-delay">
                      <FaArrowRightToBracket className="text-[#fe3d3d] size-5 lg:size-6" />
                    </div>
                  </div>

                  <div className="w-[75%] rounded-e-xl md:pr-4">
                    <button className="text-white font-medium ">
                      Talk&nbsp;to&nbsp;an&nbsp;expert
                    </button>
                  </div>
                </div>
              </Link>



            </div>
            {/* Middle Section - Video Player */}
            {/* <div className="middle flex h-full justify-center xl:justify-start xl:ml-10 2xl:justify-start 2xl:ml-14 items-center w-full">
              <div className="col-span-10 lg:col-span-5 xl:col-span-4 flex items-center justify-center">
                <VideoPlayer1
                  thumbnailSrc={videoData.thumbnailSrc}
                  videoSrc={videoData.videoSrc}
                  altText={videoData.altText}
                />
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>

  );
}
