import React from 'react';
import Image from 'next/image';
const aadab = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/aadab.webp';
const andhra = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/andhra.webp';
const daily = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/daily.webp';
const enadu = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/enadu.webp';
const hans = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/hans.webp';
const hindhu = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/hindhu.webp';
const indian_express = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/indian_express.webp';
const lokal = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/lokal.webp';
const metro = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/metro.webp';
const prajapalana = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/prajapalana.webp';
const telugu = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/telugu.webp';
const tv5 = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/tv5.webp';
const v6 = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/v6.webp';
const hmtv = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/hmtv.webp';
const telangana = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/feature_in/telangana.webp';
const FeaturedIn = () => {
  const featuredata = [
    { id: 1, imgsrc: aadab, alt: "teksacademy featurein aadab-hyderabad news channel" },
    { id: 2, imgsrc: andhra, alt: "teksacademy featurein andhra jyothi news channel" },
    { id: 3, imgsrc: daily, alt: "teksacademy featurein daily hunt news channel" },
    { id: 4, imgsrc: enadu, alt: "teksacademy featurein enadu news channel" },
    { id: 5, imgsrc: hans, alt: "teksacademy featurein hans india news channel" },
    { id: 6, imgsrc: hindhu, alt: "teksacademy featurein the hindhu news channel" },
    { id: 7, imgsrc: tv5, alt: "teksacademy featurein tv5 news channel" },
    { id: 8, imgsrc: lokal, alt: "teksacademy featurein lokal app news channel" },
    { id: 9, imgsrc: metro, alt: "teksacademy featurein metro udayam news channel" },
    { id: 10, imgsrc: prajapalana, alt: "teksacademy featurein prajapalana news channel" },
    { id: 11, imgsrc: indian_express, alt: "teksacademy featurein the indian express news channel" },
    { id: 12, imgsrc: telugu, alt: "teksacademy featurein telugu prabha news channel" },
    { id: 13, imgsrc: v6, alt: "teksacademy featurein v6 news channel" },
    { id: 14, imgsrc: telangana, alt: "teksacademy featurein telangana kranthi news channel" },
    { id: 15, imgsrc: hmtv, alt: "teksacademy featurein hmtv news channel" },
  ]
  return (
    <div className='main_container py-2 lg:py-4 xl:py-6 2xl:py-8 3xl:py-10'>
      <div className='flex flex-col gap-y-2 lg:gap-y-4 xl:gap-y-6 3xl:gap-y-8'>
      <div className=" flex flex-col items-center">
        <div className="relative flex flex-col items-center">
          <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
            <span className="text-[#1D2026]">Feature In</span>
          </div>
          <svg className="absolute top-[2.4rem] w-full h-auto" // Increased width and height
            viewBox="0 0 110 12">
            <path
              d="M0 10 Q110 -4 190 30"
              stroke="orangered"
              strokeWidth="0.8"
              fill="transparent"
              strokeLinecap="square" />
          </svg>
        </div>
      </div>
   
        <div className='grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 md:gap-8 lg:gap-12 xl:gap-10 px-4 md:px-8 lg:px-0 pb-4 w-full xl:w-3/4 xl:mx-auto'>
        
          {featuredata.map((item, index) => (
            <div key={index} className="">
              <div>
                <Image
                width={120}
                height={100}
                 className='w-full'
                  src={item.imgsrc}
                  alt={item.alt}
                />
              </div>
            </div>
          )
          )}
        </div>
        </div>
    </div>
  )
}
export default FeaturedIn