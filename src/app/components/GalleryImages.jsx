"use client"
import React, { useState, useEffect } from "react";

import Image from 'next/image';
import { MdClose, MdArrowForwardIos, MdArrowBackIosNew } from "react-icons/md";
import Link from "next/link";
const GalleryImages = ({ galleryData = [] }) => {



  const [startIndex, setStartIndex] = useState(0);
  const cardsPerPage = 15;
  const [arrowActive, setArrowActive] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

    if (!Array.isArray(galleryData) || galleryData.length === 0) {
    return null;
  }

  const handleNext = () => {
    setArrowActive(true);
    if (startIndex + cardsPerPage < galleryData.length) {
      setStartIndex(startIndex + cardsPerPage);
    }
  };

  const handlePrev = () => {
    (startIndex === cardsPerPage) ? setArrowActive(true) : setArrowActive(false);
    if (startIndex - cardsPerPage >= 0) {
      setStartIndex(startIndex - cardsPerPage);
    }
  };

  const visibleCards = galleryData.slice(startIndex, startIndex + cardsPerPage);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative group" onClick={(e) => e.stopPropagation()}>
            {/* Close Icon */}
            <MdClose
              className="absolute -top-12 right-1 text-white text-3xl cursor-pointer hover:text-red-400 transition"
              onClick={() => setSelectedImage(null)}
            />

            {/* Image */}
            <Image
              width={850}
              height={1000}
              src={selectedImage}
              alt="Popup -when click on image"
              className="max-w-[60vw] max-h-[60vh] rounded-lg shadow-2xl transition-all duration-300"
            />



            {/* Left Invisible Hover Zone */}
            <div className="absolute top-0 left-0 h-full w-1/4 group/left pointer-events-auto z-10">
              <MdArrowBackIosNew
                className="opacity-0 group-hover/left:opacity-100 text-orange-400 text-3xl cursor-pointer transition duration-300 hover:scale-125 "
                style={{ position: 'absolute', top: '50%', left: '0.5rem', transform: 'translateY(-50%)' }}
                onClick={() => {
                  const currentIndex = galleryData.findIndex(img => img.imgsrc === selectedImage);
                  const prevIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
                  setSelectedImage(galleryData[prevIndex].imgsrc);
                }}
              />
            </div>

            {/* Right Invisible Hover Zone */}
            <div className="absolute top-0 right-0 h-full w-1/4 group/right pointer-events-auto z-10">
              <MdArrowForwardIos
                className="opacity-0 group-hover/right:opacity-100 text-orange-400 text-3xl cursor-pointer transition duration-300 hover:scale-125 drop-shadow-[0_0_4px_white] hover:drop-shadow-[0_0_8px_white]"

                style={{ position: 'absolute', top: '50%', right: '0.5rem', transform: 'translateY(-50%)' }}
                onClick={() => {
                  const currentIndex = galleryData.findIndex(img => img.imgsrc === selectedImage);
                  const nextIndex = (currentIndex + 1) % galleryData.length;
                  setSelectedImage(galleryData[nextIndex].imgsrc);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Gallery */}
      <div className="py-2 lg:py-4 xl:py-6 2xl:py-8 3xl:py-10 main_container">
        <div className="flex flex-col gap-y-4 xl:gap-y-8">
          <div className="flex flex-col items-center">
            <div className="relative px-2 flex flex-col items-center">
              <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                <span className="text-[#1D2026]">Gallery</span>
              </div>
              <svg className="absolute top-[2rem] lg:top-[2.4rem] 2xl:top-[2.6rem] w-full h-auto"
                viewBox="0 0 110 12">
                <path
                  d="M0 10 Q110 -4 190 30"
                  stroke="orangered"
                  strokeWidth="1"
                  fill="transparent"
                  strokeLinecap="square"
                />
              </svg>
            </div>
          </div>


          <div className=" flex w-fit h-fit flex-col px-8 sm:px-10 md:px-10 lg:px-6 mx-auto">
            <div className="grid sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-5 md:gap-x-5 lg:gap-x-3 lg:gap-y-2 xl:gap-x-3 2xl:gap-x-3">
             {visibleCards.map((item) => (
                <div  key={item.id} className="mb-3 border-2 flex flex-col justify-center rounded-lg bg-[#EFF6F3]">
                  <div className="flex justify-center p-1.5">
                    <Image
                      className="border  rounded-lg cursor-pointer transition-transform duration-300 hover:scale-105"
                      src={item.imgsrc}
                      alt={item.name}
                      width={300}
                      height={200}
                      onClick={() => setSelectedImage(item.imgsrc)}

                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center pb-4">
            <Link href="/discover/gallery">
              <button
                className="w-36 h-9 rounded-lg font-medium 
                xs:text-[14px] sm:text-[14px] md:text-[16px] lg:text-[16px] xl:text-[16px] 2xl:text-[1rem] 2xl:h-9 2xl:w-[12rem] 3xl:w-[14rem] 3xl:h-11 3xl:text-[1.2rem] 
                shadow-md transition bg-white text-[#2a619d] hover:bg-[#2a619d] 
                border-[#2a619d] border hover:text-white"

              >
                View More
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default GalleryImages;