'use client';
import { useState } from 'react';
import twentcourses from '../../assets/Iconnn.png'
export default function VideoPlayer1({ thumbnailSrc, videoSrc, altText }) {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <div className="relative flex justify-center items-center w-64 md:w-72 lg:w-80 xl:w-96 2xl:w-[460px] 3xl:w-[560px]">
      {!isPlaying ? (
        <div
          className="relative cursor-pointer rounded-lg w-full aspect-[16/9]  overflow-hidden"
          
        >
          
          <img
            src={twentcourses.src}
            alt={altText}
            className={`rounded-lg object-cover w-full h-full ${altText != 'HRtestimonialvideo' && 'scale-105'}`}
          />
        </div>
      ) : (
        <video
          controls
          autoPlay
          className="rounded-lg w-[800px] aspect-[16/9] border-2 border-gray-400"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
}
