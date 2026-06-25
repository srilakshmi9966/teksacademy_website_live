"use client";
import { useEffect, useState } from "react";
import { LuNewspaper } from "react-icons/lu";
import { IoMicOutline } from "react-icons/io5";
import { MdOndemandVideo } from "react-icons/md";
import Image from "next/image";
import metadata from "../../../app/metadata.json"
const tabs = [
  { id: "newspapers", label: "News Papers", icon: <LuNewspaper /> },
  { id: "digitalmedia", label: "Digital Media", icon: <IoMicOutline /> },
  { id: "influencer", label: "Influencer", icon: <MdOndemandVideo /> },
];
 
const influencerTabs = [
  { id: "youtube", label: "YouTube" },
  { id: "instagram", label: "Instagram" },
];
 
const newspapersData = Array.from({ length: 11 }, (_, index) => ({
  id: index + 1,
  cardImage: `https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/newsmedia${
    index + 1
  }.webp`,
  alt: `teks academy media ${index + 1}`,
}));
 
const digitalMediaData = [
 
  {
    id: 1,
    thumbnail: "https://i.ytimg.com/vi_webp/sRkGTzl9Sbg/maxresdefault.webp",
    videoUrl: "https://www.youtube.com/embed/sRkGTzl9Sbg?si=Kd3HWjpFhXHxyDsg",
    alt: "teks academy courses",
  },
  {
    id: 2,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/video1.webp",
    videoUrl: "https://www.youtube.com/embed/5U8T7GzyQqw?si=_GTl5X60YsK1JCZr",
    alt: "teks academy at dilsuknagar",
  },
  {
    id: 3,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/video2.webp",
    videoUrl: "https://www.youtube.com/embed/L9s0LrhKz94?si=CLAS0Dr9iSBgkGyK",
    alt: "telugu now news channel",
  },
  {
    id: 4,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/video3.webp",
    videoUrl: "https://www.youtube.com/embed/ODgUnw2BJUY?si=7CHhVH2x7p8Atzsg",
    alt: "tv5 news channel",
  },
  {
    id: 5,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/video4.webp",
    videoUrl: "https://www.youtube.com/embed/okyW5H48auE?si=XXg8U88FtlosSKcp",
    alt: "abn news channel",
  },
  {
    id: 6,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/video5.webp",
    videoUrl: "https://www.youtube.com/embed/95zgphvePjo?si=CDxTT8538dasdNCQ",
    alt: "hmtv news channel ",
  },
  {
    id: 7,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/maxresdefault.webp",
    videoUrl: "https://www.youtube.com/embed/fjT2GFMFjME?si=eK0GxugAw_BjAAj1",
    alt: "24 tv news channel",
  },
  {
    id: 8,
    thumbnail: "https://i.ytimg.com/vi_webp/gEI9_5P5DBw/maxresdefault.webp",
    videoUrl: "https://www.youtube.com/embed/gEI9_5P5DBw?si=YVjpDMNuYA_77OE7",
    alt: "abn news channel ",
  },
  {
    id: 9,
    thumbnail: "https://i.ytimg.com/vi_webp/OsXdFWdHqR0/maxresdefault.webp",
    videoUrl: "https://www.youtube.com/embed/OsXdFWdHqR0?si=Xp9olFCPEbiCKEL8",
    alt: "v6 news channel",
  },
];
 
const youtubeData = [
  {
    id: 1,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/v1.webp",
    videoUrl: "https://www.youtube.com/embed/BQhP7zPTHPo?si=GUIpbUJg164JS3RG",
    alt: "about teks academy ",
  },
  {
    id: 2,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/v2.webp",
    videoUrl: "https://www.youtube.com/embed/77YknYCZojs?si=xmezOpPRQDApaRgy",
    alt: "teks academy jobs ",
  },
  {
    id: 3,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/v3.webp",
    videoUrl: "https://www.youtube.com/embed/mrxOqP5mkzA?si=Zz8lLYaSjOW8u3s-",
    alt: "best software training institute",
  },
  {
    id: 4,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/v4.webp",
    videoUrl: "https://www.youtube.com/watch?v=fwTfXIgroJQ",
    alt: "teks academy 100% placement support",
  },
  {
    id: 5,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/v5.webp",
    videoUrl: "https://www.youtube.com/embed/P83VBjbBGAc?si=0MEgwwneAwhgk6Z3",
    alt: "tekls academy software courses",
  },
  {
    id: 6,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/v6.webp",
    videoUrl: "https://www.youtube.com/embed/Dw0ra04AcFE?si=MRK88OzmmCR0T_85",
    alt: "best software training institute",
  },
  {
    id: 7,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/v7.webp",
    videoUrl: "https://www.youtube.com/embed/y3DdXD18mFY?si=SHqA0ARauRtCMPe1",
    alt: "teks academy",
  },
  {
    id: 8,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/v8.webp",
    videoUrl: "https://www.youtube.com/embed/9FtMTrx-ZNQ?si=VV0TVcwlHklV_qMd",
    alt: "teks acdemy -it and non it courses",
  },
];
 
const instagramData = [
  {
    id: 1,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in1.webp",
    videoUrl: "https://www.instagram.com/saikiranyedida/reel/CpzJ6qNJLZa/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 2,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in2.webp",
    videoUrl: "https://www.instagram.com/crazycherryboy/reel/Cq-ZbwgJmN2/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 3,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in3.webp",
    videoUrl: "https://www.instagram.com/kareena_naidu/reel/CtGiEEVtBmq/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 4,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in4.webp",
    videoUrl: "https://www.instagram.com/kareena_naidu/reel/CtGiEEVtBmq/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 5,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in5.webp",
    videoUrl: "https://www.instagram.com/iam.sudhakaran/reel/CwFs3CeNYEH/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 6,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in6.webp",
    videoUrl: "https://www.instagram.com/teja__jakkula/reel/C1ounV4hRxi/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 7,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in7.webp",
    videoUrl: "https://www.instagram.com/azhar_edutok/reel/DHTO1zjpNUp/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 8,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in8.webp",
    videoUrl: "https://www.instagram.com/arunakrithi/reel/C1HWslQJcn6/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 9,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in9.webp",
    videoUrl: "https://www.instagram.com/krishfactstelugu/reel/DF5QHZMNXMc/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 10,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in10.webp",
    videoUrl: "https://www.instagram.com/deeksha.jakkula/reel/DF2bYmVzkl2/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 11,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in11.webp",
    videoUrl: "https://www.instagram.com/techwiththarunn/reel/DDLvegay9PT/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 12,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in12.webp",
    videoUrl: "https://www.instagram.com/thetechdroid.telugu/reel/DC65oi-SqBs/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 13,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in13.webp",
    videoUrl: "https://www.instagram.com/hellovizag.in/reel/DC1TSDATyi1/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 14,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in14.webp",
    videoUrl: "https://www.instagram.com/yo.vizag/reel/DCgtufkPaz9/",
    alt: "the best sotware training institute -teks academy",
  },
  {
    id: 15,
    thumbnail: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/mediaimg/in15.webp",
    videoUrl: "https://www.instagram.com/anildevara369/reel/DCWdEwBy7j3/",
    alt: "the best sotware training institute -teks academy",
  },
];
 
const Media = () => {
  const [activeTab, setActiveTab] = useState("newspapers");
  const [activeInfluencerTab, setActiveInfluencerTab] = useState("youtube");
  const [selectedVideo, setSelectedVideo] = useState(null);
// const metadata = {
//     title:"Teks Academy Media Coverage & Highlights",
//     description:"See Teks Academy featured in media, awards, recognitions & success stories."
//   };
  const getTabData = () => {
    switch (activeTab) {
      case "newspapers":
        return newspapersData;
      case "digitalmedia":
        return digitalMediaData;
      case "influencer":
        return activeInfluencerTab === "youtube" ? youtubeData : instagramData;
      default:
        return [];
    }
  };
  useEffect(() => {
     document.title = metadata.media?.dynamicTitle;
    
     let metaDescription = document.querySelector('meta[name="description"]');
     if (!metaDescription) {
       metaDescription = document.createElement('meta');
       metaDescription.name = 'description';
       document.head.appendChild(metaDescription);
     }
     metaDescription.content = metadata.media?.description;
     
   }, [metadata.media?.dynamicTitle, metadata.media?.description]);
 
  return (
    <div className="main_container">
      {/* <div className="text-[1rem] lg:text-xl xl:text-2xl 2xl:text-[2rem] 3xl:text-[2.5rem] font-bold text-center my-2 lg:my-4 3xl:my-8">
        <span className="inline-block border-b-2 border-[#2c5ea4] pb-1 text-[#2c5ea4]">
          Media
        </span>
      </div> */}
          <div className="pb-7 flex justify-center items-center w-full">
        <div className="relative w-fit flex flex-col ">
          <h1 className="mt-6 font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
          <span className="text-[#2A619D]"> Media</span>
          </h1>    
          <svg
            className="mt-6 absolute top-9  w-full h-auto " // Increased width and height
            viewBox="0 0 110 12"
          >
            <path
              d="M0 10 Q80 -2 190 27"
              stroke="orangered"
              strokeWidth="1.5"
              fill="transparent"
              strokeLinecap="square"
            />
          </svg>
        </div>
        </div>
 
      <div className="flex justify-center w-11/12 xl:w-full mx-auto gap-4 lg:gap-16 3xl:gap-x-24 border-b-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1 lg:px-4 py-1 lg:py-2 2xl:gap-2 transition ${
              activeTab === tab.id
                ? "text-[#2c5ea4] border-b-2 border-[#2c5ea4]"
                : "text-gray-500"
            }`}
          >
            {tab.icon}
            <span className="text-[0.7rem] lg:text-base xl:text-lg 3xl:text-xl">{tab.label}</span>
          </button>
        ))}
      </div>
 
      {activeTab === "influencer" && (
        <div className="flex justify-center gap-4 lg:gap-8 mt-2 lg:mt-4">
          {influencerTabs.map((subTab) => (
            <button
              key={subTab.id}
              onClick={() => setActiveInfluencerTab(subTab.id)}
              className={`px-4 py-1 lg:py-2 text-[0.7rem] lg:text-base xl:text-lg 3xl:text-xl transition border-b-2 ${
                activeInfluencerTab === subTab.id
                  ? "text-[#2c5ea4] border-[#2c5ea4]"
                  : "text-gray-500"
              }`}
            >
              {subTab.label}
            </button>
          ))}
        </div>
      )}
 
      <div className="py-6 mb-4 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 w-11/12 xl:w-full mx-auto  gap-3 lg:gap-6 2xl:gap-8 3xl:gap-10 mt-6">
        {/* {getTabData().map((item) =>
          activeTab === "newspapers" ? (
            <Image
              key={item.id}
              src={item.cardImage}
              alt={item.alt}
              width={500}
              height={500}
              className="rounded-lg shadow-md"
            />
          ) : activeTab === "influencer" && activeInfluencerTab === "instagram" ? (
            <a
              key={item.id}
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block"
            >
              <Image
                src={item.thumbnail}
                alt={item.alt}
                width={400}
                height={400}
                className="rounded-lg shadow-md cursor-pointer"
              />
            </a>
          ) : (
            <button
              key={item.id}
              onClick={() => setSelectedVideo(item.videoUrl)}
              className="relative"
            >
              <Image
                src={item.thumbnail}
                alt={item.alt}
                width={400}
                height={240}
                className="rounded-lg shadow-md cursor-pointer"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-opacity-40 rounded-lg">
                <div className="flex items-center justify-center w-16 h-16 border-4 border-gray-300 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="w-16 h-16 opacity-80"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </button>
          )
        )} */}
        {getTabData().map((item) =>
          activeTab === "newspapers" ? (
            <Image
              key={item.id}
              src={item.cardImage}
              alt={item.alt}
              width={500}
              height={500}
              className="rounded-lg   shadow-md"
            />
          ) : activeTab === "influencer" &&
            activeInfluencerTab === "instagram" ? (
            <a
              key={item.id}
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block"
            >
              <Image
                src={item.thumbnail}
                alt={item.alt}
                width={400}
                height={400}
                className="rounded-lg shadow-md cursor-pointer "
              />
               
              <div className="absolute  inset-0 flex items-center justify-center bg-opacity-30 rounded-lg bg-gray-950">
                <div className="flex items-center justify-center w-8 h-8 xl:w-16 xl:h-16 border-4 border-white rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="w-10 h-10"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </a>
          ) : (
            <button
              key={item.id}
              onClick={() => setSelectedVideo(item.videoUrl)}
              className="relative "
            >
              <img
                src={item.thumbnail}
                alt={item.alt}
                width={400}
                height={240}
                className="rounded-lg shadow-md cursor-pointer"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-opacity-40 rounded-lg bg-gray-950">
                <div className="flex items-center justify-center w-8 h-8 xl:w-16 xl:h-16 border-4 border-gray-300 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="w-16 h-16 opacity-80 "
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </button>
          )
        )}
      </div>
 
      {selectedVideo && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-950  bg-opacity-50 z-30">
          <div className="bg-white p-2 pt-10 rounded-lg shadow-lg relative">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-2 right-2 text-xl font-bold"
            >
              ✖
            </button>
            <iframe
              width="600"
              height="360"
              src={selectedVideo}
              title="Video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};
 
export default Media;