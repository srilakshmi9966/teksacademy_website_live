"use client";
import React, { useState } from "react";
import { IoPerson } from "react-icons/io5";
import { TbCalendarMonthFilled } from "react-icons/tb";
import { MdArrowOutward } from "react-icons/md";
import { MdArrowForwardIos } from "react-icons/md";
import { MdArrowBackIosNew } from "react-icons/md";
import Image from "next/image";
const blog_img1 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/blog-img1.webp";
const blog_img2 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/blog-img2.webp";
const blog_img3 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/blog-img3.webp";
const blogo1 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/blogo1.webp";
const marketing = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/marketing.webp";
const java = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/java.webp";
const datascience = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/datascience.webp";
const python = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/python.webp";
const reasons = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/reasons.webp";
const aws = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/aws.webp";
const hiring = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/hiring.webp";
const vlsi = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/vlsi.webp";
const frontend = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/frontend.webp";
const backlink = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/backlink.webp";
const quantum = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/quantum.webp";
const careerds = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/careerds.webp";
const projects = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/projects.webp";
const tableau = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/tableau.webp";
const content = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/content.webp";
const interview = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/blog/interview.webp";
import { Flag } from "lucide-react";
const Blog = () => {
  const cardsPerPage = 8;
  const [startIndex, setStartIndex] = useState(0);
  const [endIndex, setEndIndex] = useState(cardsPerPage);
  const cardData = [
    {
      id: 1,
      image: marketing,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 25, 2025",
      tech: "Digital Marketing",
      headLine:
        "Learn Social Media Marketing from the Best Digital Marketing Insititute!",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 2,
      image: java,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 22, 2025",
      tech: "Java",
      headLine: " Java Online Training: Your Shortcut to Smart Coding!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
    {
      id: 3,
      image: aws,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 21, 2025",
      tech: "AWS and DevOps",
      headLine: "Develop Your Skills with AWS and DevOps Course!",
      //query: "Where mobile devices dominate internet usage, responsive web design more crucial."
    },
    {
      id: 4,
      image: datascience,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 20, 2025",
      tech: " Data Science ",
      headLine: "Future is Data- Get Certified with Data Science Training!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
    {
      id: 5,
      image: python,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 19, 2025",
      tech: "Full Stack Python",
      headLine: "Why Companies Are Hiring More Full Stack Python Developers?",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 6,
      image: reasons,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 18, 2025",
      tech: "Digital Marketing",
      headLine: "5 Reasons to Take Digital Marketing Training!",
      //query: "Where mobile devices dominate internet usage, responsive web design more crucial."
    },
    {
      id: 7,
      image: hiring,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 7, 2025",
      tech: "Hiring",
      headLine: "How to win the Hiring and Firing battle of software Duniya?",
      //query: "Where mobile devices dominate internet usage, responsive web design more crucial."
    },
    {
      id: 8,
      image: vlsi,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "February 21, 2025",
      tech: " VLSI",
      headLine: " Transformation of VLSI with Latest Technologies in 2025!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
    {
      id: 9,
      image: frontend,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "January 29, 2025",
      tech: "Full Stack Developer",
      headLine:
        "5 Essential Front-End Frameworks Every Full Stack Developer Should Know!",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 10,
      image: backlink,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 10, 2025",
      tech: "SEO",
      headLine: "Backlinks vs Referring Domain",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 11,
      image: marketing,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 25, 2025",
      tech: "Digital Marketing",
      headLine:
        "Learn Social Media Marketing from the Best Digital Marketing Insititute!",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 12,
      image: java,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 22, 2025",
      tech: "Java",
      headLine: " Java Online Training: Your Shortcut to Smart Coding!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
    {
      id: 13,
      image: aws,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 21, 2025",
      tech: "AWS and DevOps",
      headLine: "Develop Your Skills with AWS and DevOps Course!",
      //query: "Where mobile devices dominate internet usage, responsive web design more crucial."
    },
    {
      id: 14,
      image: datascience,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 20, 2025",
      tech: " Data Science ",
      headLine: "Future is Data- Get Certified with Data Science Training!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
    {
      id: 15,
      image: python,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 19, 2025",
      tech: "Full Stack Python",
      headLine: "Why Companies Are Hiring More Full Stack Python Developers?",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 16,
      image: reasons,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 18, 2025",
      tech: "Digital Marketing",
      headLine: "5 Reasons to Take Digital Marketing Training!",
      //query: "Where mobile devices dominate internet usage, responsive web design more crucial."
    },
    {
      id: 17,
      image: hiring,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 7, 2025",
      tech: "Hiring",
      headLine: "How to win the Hiring and Firing battle of software Duniya?",
      //query: "Where mobile devices dominate internet usage, responsive web design more crucial."
    },
    {
      id: 18,
      image: vlsi,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "February 21, 2025",
      tech: " VLSI",
      headLine: " Transformation of VLSI with Latest Technologies in 2025!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
    {
      id: 19,
      image: frontend,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "January 29, 2025",
      tech: "Full Stack Developer",
      headLine:
        "5 Essential Front-End Frameworks Every Full Stack Developer Should Know!",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 20,
      image: backlink,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 10, 2025",
      tech: "SEO",
      headLine: "Backlinks vs Referring Domain",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 21,
      image: marketing,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 25, 2025",
      tech: "Digital Marketing",
      headLine:
        "Learn Social Media Marketing from the Best Digital Marketing Insititute!",
      //query: "Are you looking to improve your website's visibility and attract more organic traffic?"
    },
    {
      id: 22,
      image: java,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 22, 2025",
      tech: "Java",
      headLine: " Java Online Training: Your Shortcut to Smart Coding!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
    {
      id: 23,
      image: aws,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 21, 2025",
      tech: "AWS and DevOps",
      headLine: "Develop Your Skills with AWS and DevOps Course!",
      //query: "Where mobile devices dominate internet usage, responsive web design more crucial."
    },
    {
      id: 24,
      image: datascience,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 20, 2025",
      tech: " Data Science ",
      headLine: "Future is Data- Get Certified with Data Science Training!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
    {
      id: 25,
      image: aws,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 21, 2025",
      tech: "AWS and DevOps",
      headLine: "Develop Your Skills with AWS and DevOps Course!",
      //query: "Where mobile devices dominate internet usage, responsive web design more crucial."
    },
    {
      id: 26,
      image: datascience,
      profile_img: blogo1,
      name: "Ben Stokes",
      date: "March 20, 2025",
      tech: " Data Science ",
      headLine: "Future is Data- Get Certified with Data Science Training!",
      //query: "Unlock the full potential of your digital marketing strategy with the power of PPC."
    },
  ];
  const totalCards = cardData.length;
  const visibleCards = cardData.slice(startIndex, endIndex);
  const nextClick = () => {
    if (endIndex < totalCards) {
      setStartIndex(startIndex + cardsPerPage);
      setEndIndex(endIndex + cardsPerPage);
    }
  };
  const prevClick = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - cardsPerPage);
      setEndIndex(endIndex - cardsPerPage);
    }
  };
  return (
    <div className="main_container">
      <div className={`flex flex-col items-center py-2 lg:py-4 xl:py-6 2xl:py-8 3xl:py-10`}>
        <div className="flex justify-center w-full">
          <div className="relative px-2 w-fit flex flex-col items-center">
            <div className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
              <span className="">Blog</span>
            </div>
            <svg
              className="absolute top-9 lg:top-12 w-[150%] h-auto" // Increased width and height
              viewBox="0 0 110 12"
            >
              <path
                d="M0 9 Q80 -2 190 27"
                stroke="orangered"
                strokeWidth="1.5"
                fill="transparent"
                strokeLinecap="square"
              />
            </svg>
          </div>
        </div>
        {/* for heading  */}
        <div className="text-center flex flex-col items-center align-middle">
          <div className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] lg:leading-[48px] tracking-wider">
            <div className="flex px-3 lg:px-0 py-2 lg:py-3 xl:py-4 2xl:py-6 items-center justify-center">
              Insights & Innovations: Our Latest Blog Posts
            </div>
          </div>
          <div className="w-4/5 lg:w-2/3 2xl:w-3/5 px-5 font-figtree font-normal text-[10px] 2xl:text-[0.8rem] tracking-normal text-center">
            Explore our blog to discover actionable insights, success stories,
            and expert advice that can help drive growth for your business.
          </div>
        </div>
        {/* cards start here */}
        <div className="flex 3xl:w-[94%] flex-col items-center xl:mt-6 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-y-6 lg:gap-6 xl:gap-4 2xl:gap-4 3xl:gap-6 p-4 px-10 sm:px-12 md:px-14 lg:px-20 xl:px-0 2xl:px-12 3xl:px-16">
            {visibleCards.map((card) => (
              <div
                className="bg-white border border-gray-200 h-80 2xl:h-[380px] 3xl:h-[460px] p-3 rounded-lg"
                key={card.id}
              >
                <div className="h-[55%] w-full">
                  <img
                    className="w-full rounded-md h-full"
                    src={card.image}
                    alt="image"
                  />
                </div>
                <div className="h-[45%] flex flex-col justify-between pt-4 px-2">
                  <div className="text-[#4B6BFB] text-[12px] 3xl:text-[1rem] bg-[#4B6BFB0D] w-fit p-1 rounded-md">
                    {card.tech}
                  </div>

                  <div className="text-xs 2xl:text-[1.1rem] 3xl:text-[1.34rem] leading-snug font-bold pt-1 flex-grow flex items-start">
                    {card.headLine}
                  </div>
                  {/* person name logo and date  */}
                  <div className="flex justify-between">
                    <div className="flex items-center gap-x-2">
                      <img
                        className="w-8 h-8 3xl:h-9 3xl:w-9 rounded-full"
                        src={card.profile_img}
                        alt="image"
                      />
                      <div className="text-[10px] 2xl:text-[12px] 3xl:text-[14px] text-[#97989F]">
                        {card.name}
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-x-1">
                      <div className="text-base 2xl:text-lg">
                        <TbCalendarMonthFilled />
                      </div>
                      <div className="text-[10px] 2xl:text-[12px] 3xl:text-[14px] pt-[3px] tracking-wider text-[#97989F]">
                        {card.date}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-x-6 pb-4">
            <button
              className={`h-10 w-10 2xl:h-12 2xl:w-12 rounded-full flex justify-center items-center ${startIndex === 0
                  ? "border border-[#A0CD9E] bg-none text-gray-400 cursor-not-allowed"
                  : "bg-[#A0CD9E] text-black outline-none"
                }`}
              onClick={prevClick}
              disabled={startIndex === 0}
            >
              <MdArrowBackIosNew className="h-4 w-4" />
            </button>
            <button
              className={`h-10 w-10 2xl:h-12 2xl:w-12 rounded-full flex justify-center items-center ${endIndex >= totalCards
                  ? "border border-[#A0CD9E] bg-none text-gray-400 cursor-not-allowed"
                  : "bg-[#A0CD9E] text-black outline-none"
                }`}
              onClick={nextClick}
              disabled={endIndex >= totalCards}
            >
              <MdArrowForwardIos className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Blog;
