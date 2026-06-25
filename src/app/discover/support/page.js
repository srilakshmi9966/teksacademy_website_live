const support_men = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/support_us/support_men.webp";
const file_support = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/support_us/file_support.webp";
import { FaCircleArrowRight } from "react-icons/fa6";
import Image from "next/image";
export  const metadata = {
  title:"Teks Academy Support - Get Assistance",
  description:"Need help? Contact the Teks Academy support team for prompt answers and assistance."
};
import Supportform from "@/app/forms/Supportform";
const Support = () => {
  //  useEffect(() => {
  //       document.title = `${metadata?.title}`;
    
  //       let metaDescription = document.querySelector('meta[name="description"]');
    
  //       if (!metaDescription) {
  //         metaDescription = document.createElement('meta');
  //         metaDescription.name = 'description';
  //         document.head.appendChild(metaDescription);
  //       }
  //       metaDescription.content = metadata?.description;
  //     },[metadata?.title, metadata?.description])
  return (
    <>
 

    <div className="flex flex-col items-center gap-y-10 ">

      <div className="main_container mx-auto text-center">
        {/* <div className="font-bold mt-5 inline-block text-[1.2rem] md:text-[1.4rem] lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] text-[#2A619D] tracking-normal text-center align-middle border-[#2A619D] border-b-2">
          Support
        </div> */}
           <div className="flex justify-center items-center w-full">
        <div className="relative w-fit flex flex-col ">
          <h1 className="mt-6 font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
          <span className="text-[#2A619D]">Support</span>
          </h1>
          <svg
            className="mt-6 absolute top-11  w-fit h-auto " // Increased width and height
            viewBox="0 0 110 12"
          >
            <path
              d="M0 10 Q80 -2 190 27"
              stroke="orangered"
              strokeWidth="1.03"
              fill="transparent"
              strokeLinecap="square"
            />
          </svg>
        </div>
        </div>
      </div>
      <div className="bg-[#2A619D] w-full">
        {/**bg color */}
        <div className="main_container mx-auto h-full">
          {/**contailer */}
          <div className="w-full mb-8 flex flex-col xl:flex-row lg:gap-x-20">
            <div className="relative lg:left-14 xl:left-0 w-full lg:w-1/2 sm:h-[400px] h-[480px] flex justify-start xl:h-full  md:px-5 md:h-[430px] lg:justify-center  lg:px-0 items-center ">
              {/**main card */}
              <div className="w-60 h-60 pl-3 md:pl-0 md:w-60 md:h-60 lg:h-72 lg:w-72 xl:w-80 xl:h-[340px] 2xl:h-[430px] 2xl:w-96 3xl:w-[420px] xl:mt-24 2xl:mt-28">
                <Image width={400} height={100}
                  className="w-full h-full"
                  src={support_men}
                  alt="support form left image"
                />
              </div>

              <div className="absolute top-[23%] sm:top-[20%] lg:top-[17%] xl:top-[28%] right-4 sm:right-10 md:right-14 lg:-right-24 xl:-right-12 2xl:right-0  flex flex-col gap-y-3 2xl:gap-y-5 ">
                <div className="bg-white rounded-tl-2xl p-[2px] 2xl:p-1 rounded-r-lg flex gap-x-2 w-auto h-auto">
                  <div className="h-full flex justify-center items-center p-[2px]">
                    <Image width={400} height={100}
                      className="h-10 w-10 lg:h-12 lg:w-12 mt-1 lg:mt-2 2xl:h-14 2xl:w-14"
                      src={file_support}
                      alt="file_support image"
                    />
                   
                  </div>
                  <div className="flex flex-col justify-center items-start pr-2">
                    <div className="w-full h-auto flex justify-between items-center font-medium text-[9px] sm:text-[10px] md:text-[10px] lg:text-[12px] xl:text-[12px] 2xl:text-[0.9rem] 3xl:text-[1rem] tracking-normal">
                      <div> Enrollment Issues</div>
                      <FaCircleArrowRight className="absolute right-2 text-[#FE543D] w-3 h-3 2xl:w-4 2xl:h-4" />
                    </div>
                    <div className="h-auto text-[#879297] text-[7px] sm:text-[8px] md:text-[8px] lg:text-[10px] xl:text-[10px] 2xl:text-[0.8rem] 3xl:text-[0.9rem]">
                    Facing trouble while enrolling?
                    </div>
                    <div className="w-full h-auto text-[#879297] text-[7px] sm:text-[8px] md:text-[8px] lg:text-[10px] xl:text-[10px] 2xl:text-[0.8rem] 3xl:text-[0.9rem]">
                    Get immediate help!
                    </div>
                  </div>
                </div>

                <div className="relative left-3 sm:left-8 lg:left-10 bg-white rounded-tl-2xl p-[2px] 2xl:p-1 rounded-r-lg flex gap-x-2 w-auto h-auto">
                  <div className="h-full flex justify-center items-center p-[2px]">
                      <Image width={400} height={100}
                      className="h-10 w-10 lg:h-12 lg:w-12 mt-1 lg:mt-2 2xl:h-14 2xl:w-14"
                      src={file_support}
                      alt="file_support image"
                    />
                   
                  </div>
                  <div className="flex flex-col justify-center items-start pr-2">
                    <div className="w-full h-auto flex justify-between items-center font-medium text-[9px] sm:text-[10px] md:text-[10px] lg:text-[12px] xl:text-[12px] 2xl:text-[0.9rem] 3xl:text-[1rem] tracking-normal">
                      <div> Fee Payment Queries </div>
                      <FaCircleArrowRight className="absolute right-2 text-[#FE543D] w-3 h-3 2xl:w-4 2xl:h-4" />
                    </div>
                    <div className=" h-auto text-[#879297] text-[7px] sm:text-[8px] md:text-[8px] lg:text-[10px] xl:text-[10px] 2xl:text-[0.8rem] 3xl:text-[0.9rem]">
                    Need help with fees or payments?
                    </div>
                    <div className="w-full h-auto text-[#879297] text-[7px] sm:text-[8px] md:text-[8px] lg:text-[10px] xl:text-[10px] 2xl:text-[0.8rem] 3xl:text-[0.9rem]">
                    Contact us!
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-tl-2xl p-[2px] 2xl:p-1 rounded-r-lg flex gap-x-2 w-auto h-auto">
                  <div className="h-full flex justify-center items-center p-[2px]">
                     <Image width={400} height={100}
                      className="h-10 w-10 lg:h-12 lg:w-12 mt-1 lg:mt-2 2xl:h-14 2xl:w-14"
                      src={file_support}
                      alt="file_support image"
                    />
                   
                  </div>
                  <div className="flex flex-col justify-center items-start pr-2">
                    <div className="w-full h-auto flex justify-between items-center font-medium text-[9px] sm:text-[10px] md:text-[10px] lg:text-[12px] xl:text-[12px] 2xl:text-[0.9rem] 3xl:text-[1rem] tracking-normal">
                      <div> Access to E-Resources</div>
                      <FaCircleArrowRight className="absolute right-2 text-[#FE543D] w-3 h-3 2xl:w-4 2xl:h-4" />
                    </div>
                    <div className="h-auto text-[#879297] text-[7px] sm:text-[8px] md:text-[8px] lg:text-[10px] xl:text-[10px] 2xl:text-[0.8rem] 3xl:text-[0.9rem]">
                    Can’t access course videos,PDFs?
                    </div>
                    <div className="w-full h-auto text-[#879297] text-[7px] sm:text-[8px] md:text-[8px] lg:text-[10px] xl:text-[10px] 2xl:text-[0.8rem] 3xl:text-[0.9rem]">
                    We will assist! 
                    </div>
                  </div>
                </div>

                <div className="relative left-3 sm:left-8 lg:left-10 bg-white rounded-tl-2xl p-[2px] 2xl:p-1 rounded-r-lg flex gap-x-2 w-auto h-auto">
                  <div className="h-full flex justify-center items-center p-[2px]">
                       <Image width={400} height={100}
                      className="h-10 w-10 lg:h-12 lg:w-12 mt-1 lg:mt-2 2xl:h-14 2xl:w-14"
                      src={file_support}
                      alt="file_support image"
                    />
                   
                  </div>
                  <div className="flex flex-col justify-center items-start pr-2">
                    <div className="w-full h-auto flex justify-between items-center font-medium text-[9px] sm:text-[10px] md:text-[10px] lg:text-[12px] xl:text-[12px] 2xl:text-[0.9rem] 3xl:text-[1rem] tracking-normal">
                      <div>Batch Timings</div>
                      <FaCircleArrowRight className="absolute right-2 text-[#FE543D] w-3 h-3 2xl:w-4 2xl:h-4" />
                    </div>
                    <div className="h-auto text-[#879297] text-[7px] sm:text-[8px] md:text-[8px] lg:text-[10px] xl:text-[10px] 2xl:text-[0.8rem] 3xl:text-[0.9rem]">
                    Need help with rescheduling?
                    </div>
                    <div className="w-full h-auto text-[#879297] text-[7px] sm:text-[8px] md:text-[8px] lg:text-[10px] xl:text-[10px] 2xl:text-[0.8rem] 3xl:text-[0.9rem]">
                    Let us know! 
                    </div>
                  </div>
                </div>

              </div>
            </div>

            
            <div className="lg:w-96 xl:w-full 2xl:w-[32%] md:w-[78%] sm:mx-5 flex mx-4 md:mx-10 lg:mx-auto  xl:mx-0 xl:p-6">
              <div className="w-full"><Supportform/></div>

            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};
export default Support;