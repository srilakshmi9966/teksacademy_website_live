import Image from "next/image";
import Partners from "./Partners";
import Branchform from "../forms/Branchform";
import { IoStar } from "react-icons/io5";
import { toast, Toaster } from "react-hot-toast"; 
const Branchname = ({ branchData }) => {
  return (
    <>
      <div className="xs:bg-[url('https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/banner_img.webp')] bg-cover bg-center">
        <div className="main_container mx-auto flex px-6 xl:px-0 3xl:py-14 2xl:py-12 xl:py-8 lg:py-6 py-4">
          <div className="flex flex-col xl:flex-row w-full gap-2 lg:gap-4 xl:gap-8">
            {/* Text Section - 60% */}
            <div className="flex-[60%] 2xl:flex-[70%] text-[#f5f6f7] pb-5">
              <div className="flex items-center space-x-1 text-[0.68rem] 2xl:text-base 3xl:text-lg">
                <span className="font-medium">{branchData ?.Rating}</span>
                <span className="flex flex-row items-center">
                  <IoStar className="text-[#FCD503]" />
                  <IoStar className="text-[#FCD503]" />
                  <IoStar className="text-[#FCD503]" />
                  <IoStar className="text-[#FCD503]" />
                  <IoStar className="text-[#FCD503]" />
                </span>
                <span className="2xl:text-[11px] 3xl:text-[0.9rem] font-light">
                  {branchData ?.Reviews}
                </span>
              </div>
              <div className="grid gap-3 lg:gap-4 2xl:gap-8">
                <h1 className="text-white text-[20px] lg:text-[32px] xl:text-[40px] 2xl:text-[48px] 3xl:text-[54px] font-Nunito,sans-serif leading-tight">
                  {branchData.title}
                </h1>

                <div className="text-[#F24E1E] text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] font-semibold xl:mt-4">
                  learn IT courses →
                </div>

                <div className="3xl:leading-9 font-light text-justify text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem] text-white">
                  {branchData.about}
                </div>

                <a
                  href="/discover/contact-us"
                  className="bg-[#FE543D] text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] text-white p-2 xl:px-6 xl:py-3 rounded-md font-semibold shadow-md w-fit inline-block"
                >
                  Enquiry Now »
                </a>
              </div>
            </div>

            {/* Form Section - 40% */}
            <div className="flex-[40%] 2xl:flex-[25%]  border rounded-xl 3xl:mx-14 2xl:p-4 3xl:p-6 lg:p-4 mx-6 lg:mx-40 p-3 xl:mx-0 bg-white">
            <Toaster
  position="top-right"
  reverseOrder={false}
  containerStyle={{
    zIndex: 999999, // ✅ this actually works
  }}
  toastOptions={{
    duration: 5000,
    style: {
      borderRadius: "8px",
      fontSize: "14px",
      padding: "10px 14px",
    },
    success: {
      style: {
        background: "#22c55e",
        color: "#fff",
      },
    },
    error: {
      style: {
        background: "#ef4444",
        color: "#fff",
      },
    },
  }}
/>
         <Branchform branch={branchData?.Branch} />
            </div>
          </div>
        </div>
      </div>

      <Partners />
    </>
  );
};

export default Branchname;
