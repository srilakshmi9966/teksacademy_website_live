"use client";
import React, { useEffect } from "react";
import Image from "next/image";
const img1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img1.webp";
const img2 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img2.webp";
const img3 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img3.webp";
const img4 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img4.webp";
const img5 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img5.webp";
const img6 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img6.webp";
const person1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person1.webp";
const person2 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person2.webp";
const person5 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person5.webp";
const person7 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person7.webp";
const person8 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person8.webp";
const person10 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person10.webp";
const person12 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person12.webp";
const person13 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person13.webp";
const person14 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person14.webp";
const person15 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person15.webp";
const person16 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person16.webp";
const person17 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person17.webp";
const person18 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person18.webp";
const person19 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person19.webp";
const person20 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person20.webp";
const person21 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person21.webp";
const person22 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person22.webp";
const person23 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person23.webp";
const person24 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person24.webp";
const person25 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person25.webp";
const person26 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person26.webp";
const person27 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person27.webp";
const person28 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person28.webp";
const person29 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person29.webp";
const person30 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person30.webp";
const person31 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person31.webp";
const person32 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person32.webp";
const person33 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person33.webp";
const person34 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person34.webp";
const person35 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person35.webp";
const Adobe_Corporate_Logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/Adobe_Corporate_Logo.webp";
const geovista_logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/geovista_logo.webp";
const honeyygroup =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/honeyygroup.webp";
const kapil_it_logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/kapil_it_logo.webp";
const microsoft_logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/microsoft_logo.webp";
const Accenture =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Accenture.webp";
const Amazon_logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Amazon_logo.webp.webp";
const capgemini =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/capgemini.webp";
const clove =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/clove.webp";
const Cognizant_logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Cognizant_logo.webp.webp";
const Cyient_logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Cyient_logo.webp.webp";
const Deloitte_Logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Deloitte_Logo.webp";
const delta =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/delta.webp";
const Infosys_logo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Infosys_logo.webp";
const s4 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/s4.webp";
const se =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/se.webp";
const Toyota =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Toyota.webp";
const logo_bg =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/logo_bg.webp.webp";
import Successstories from "../components/Successstories";
import Link from "next/link";

const metadata = {
  title: "Teks Academy Student Success Stories",
  description:
    "Explore real success stories of students placed through Teks Academy training & career programs.",
};
const SuccessStories = () => {
  const alumniCard = [
    {
      id: 1,
      image: person1,
      name: "PRIYA",
      department: "Elevation Designer",
      companyLogo: geovista_logo,
    },
    {
      id: 2,
      image: person2,
      name: "MAHESH",
      department: "Design Engineer",
      companyLogo: honeyygroup,
    },

    {
      id: 7,
      image: person7,
      name: "RUPESH ",
      department: "BIM Modeler",
      companyLogo: honeyygroup,
    },
    {
      id: 8,
      image: person8,
      name: "SANATH CHANDRAN",
      department: "Designer",
      companyLogo: kapil_it_logo,
    },

    {
      id: 10,
      image: person10,
      name: "SALMA",
      department: "Developer",
      companyLogo: Accenture,
    },

    {
      id: 12,
      image: person12,
      name: "ADNAN KHAN",
      department: "Sales Force Administration",
      companyLogo: capgemini,
    },
    {
      id: 13,
      image: person13,
      name: " SAILAJA",
      department: "Digital Marketing",
      companyLogo: Deloitte_Logo,
    },
    {
      id: 14,
      image: person14,
      name: "N JAGADEESH",
      department: "Developer",
      companyLogo: microsoft_logo,
    },
    {
      id: 15,
      image: person15,
      name: "NIKHILA A",
      department: "Full Stack Developer",
      companyLogo: Adobe_Corporate_Logo,
    },
    {
      id: 5,
      image: person5,
      name: "DILEEP",
      department: "CAD Engineer",
      companyLogo: honeyygroup,
    },
    {
      id: 16,
      image: person16,
      name: "SHANMUKH",
      department: "Design Engineer",
      companyLogo: geovista_logo,
    },
    {
      id: 17,
      image: person17,
      name: "RAVI TEJA",
      department: "Data Analyst",
      companyLogo: Infosys_logo,
    },
    {
      id: 18,
      image: person18,
      name: " VAMSHI",
      department: "UI/UX Designer",
      companyLogo: kapil_it_logo,
    },
    {
      id: 19,
      image: person19,
      name: "VINOD",
      department: "Testing",
      companyLogo: microsoft_logo,
    },
    {
      id: 20,
      image: person20,
      name: "G SAIRAM",
      department: "3D BIM Modeller",
      companyLogo: honeyygroup,
    },
    {
      id: 21,
      image: person21,
      name: "AZHARUDDIN",
      department: "Testing",
      companyLogo: logo_bg,
    },
    {
      id: 22,
      image: person22,
      name: "ANAND",
      department: "SP 3D Engineer",
      companyLogo: honeyygroup,
    },
    {
      id: 23,
      image: person23,
      name: "TEJA REDDY",
      department: "REVIT Modeller",
      companyLogo: kapil_it_logo,
    },
    {
      id: 24,
      image: person24,
      name: "NAGENDHRA BABU",
      department: "REVIT Modeller",
      companyLogo: honeyygroup,
    },
    {
      id: 25,
      image: person25,
      name: "C RAVI",
      department: "Developer",
      companyLogo: Accenture,
    },
    {
      id: 26,
      image: person26,
      name: "CH BRAHMAM",
      department: "Software Engineer",
      companyLogo: Amazon_logo,
    },
    {
      id: 27,
      image: person27,
      name: "A RANJITH",
      department: "Cloud Computing",
      companyLogo: capgemini,
    },
    {
      id: 28,
      image: person28,
      name: "BINDU MADHAVI",
      department: "Web Development",
      companyLogo: kapil_it_logo,
    },
    {
      id: 29,
      image: person29,
      name: "RAJESWARI",
      department: "Jr BIM Modeller",
      companyLogo: honeyygroup,
    },
    {
      id: 30,
      image: person30,
      name: "SUBHAM ",
      department: "Jr Developer",
      companyLogo: microsoft_logo,
    },
    {
      id: 31,
      image: person31,
      name: "RAMANA BABU",
      department: "Jr BIM Modeller",
      companyLogo: geovista_logo,
    },
    {
      id: 32,
      image: person32,
      name: "HARI KRISHNA B",
      department: "AWS Engineer",
      companyLogo: Toyota,
    },
    {
      id: 33,
      image: person33,
      name: "SAI RAGHAVA",
      department: "Jr Developer",
      companyLogo: Amazon_logo,
    },
    {
      id: 34,
      image: person34,
      name: "VENKATESH",
      department: "Cloud Engineer",
      companyLogo: microsoft_logo,
    },
    {
      id: 35,
      image: person35,
      name: "RAVALI A",
      department: "Data Analyst",
      companyLogo: Adobe_Corporate_Logo,
    },
  ];
  useEffect(() => {
    document.title = `${metadata?.title}`;

    let metaDescription = document.querySelector('meta[name="description"]');

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = metadata?.description;
  }, [metadata?.title, metadata?.description]);
  return (
    <>
      <div className="">
        <div className="main_container mx-auto pb-10 ">
          <div className="w-full flex justify-center">
            <div className="relative px-2 pb-2 lg:py-4 2xl:my-5 flex flex-col items-center">
              <h1 className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                <span className="text-[#2A619D]">Our&nbsp;Success&nbsp;</span>
                <span>Stories</span>
              </h1>
              <svg
                className="absolute top-[2rem] lg:top-[3.2rem] w-[84%] h-auto" // Increased width and height
                viewBox="0 0 110 12"
              >
                <path
                  d="M0 10 Q110 -4 190 30"
                  stroke="orangered"
                  strokeWidth="0.7"
                  fill="transparent"
                  strokeLinecap="square"
                />
              </svg>
            </div>
          </div>
          <div className="bg-[#0E2849] text-white px-2 sm:px-4 md:px-6 xl:px-16 mt-4">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-x-12">
              {/* Left Section */}
              <div className="w-full space-y-4 lg:py-6 lg:w-4/5 3xl:1/2 2xl:space-y-8 3xl:space-y-10 mt-4 lg:mt-0">
                <div className="flex space-x-8">
                  <Link href="/">
                    <button className="bg-[#3D4C5E] text-xs 3xl:text-sm w-48 3xl:w-52 py-1 xl:py-3 3xl:py-4 lg:py-3 xs:py-2 lg:px-4 rounded">
                      700+ Hiring Companies
                    </button>
                  </Link>
                  {/* <button className="bg-[#3D4C5E] text-xs 3xl:text-sm w-48 3xl:w-60 py-1 xl:py-3 3xl:py-4 rounded">
                  View Testimonials
                </button> */}
                </div>
                <h1 className="text-xl xs:text-md sm:text-md lg:text-xl xl:text-2xl 2xl:text-3xl 3xl:text-4xl pr-10 xl:pr-20 font-bold">
                  Our Ultimate Goal!<br></br>
                  <span className="text-xl xs:text-xs sm:text-xs lg:text-sm xl:text-xl  2xl:text-2xl 3xl:text-3xl pr-10 xl:pr-20 font-bold">
                    {" "}
                    Making Job Cracking- Simple, Smarter and Faster
                  </span>
                </h1>
                <div className="flex space-x-8">
                  <Link href="discover/contact-us">
                    <button className="bg-white text-black h-10 2xl:h-12 3xl:h-16 2xl:px-7 flex justify-center items-center w-48 xl:w-52 md:px-2  xs:px-1 3xl:w-60 text-xs lg:text-sm 3xl:text-lg font-medium px-7 lg:px-2 leading-tight py-1 xl:py-2 rounded-sm">
                      Explore Career Transitions
                    </button>
                  </Link>
                  {/* <button className="border border-white h-10 2xl:h-12 3xl:h-16 2xl:px-14 flex justify-center items-center w-48 xl:w-52 3xl:w-60 text-xs lg:text-sm 3xl:text-lg font-medium px-7 lg:px-2 leading-tight  py-1 xl:py-2 rounded-sm">
                  View Testimonials
                </button> */}
                </div>
                <div className="text-white text-[12px] 3xl:text-[1rem]">
                  Our presence proudly extends across 4 major cities in the 4
                  southern states of India.
                </div>
              </div>
              {/* Right Section (Image Grid) */}
              <div className="grid grid-cols-3 gap-x-5 py-4">
                <div className="flex flex-col justify-center gap-y-4 ">
                  <Image
                    width={300}
                    height={60}
                    src={img1}
                    alt="Group of students"
                    className="rounded-lg w-40 3xl:w-48 h-auto"
                  />
                  <Image
                    width={300}
                    height={60}
                    src={img4}
                    alt="Classroom"
                    className="rounded-lg w-40 3xl:w-48 h-auto"
                  />
                </div>
                <div className="flex flex-col justify-center gap-y-4">
                  <Image
                    width={300}
                    height={60}
                    src={img2}
                    alt="Discussion"
                    className="rounded-lg w-40 3xl:w-48 h-auto"
                  />
                  <Image
                    width={300}
                    height={60}
                    src={img5}
                    alt="Mentor guiding"
                    className="rounded-lg w-40 3xl:w-48 h-auto"
                  />
                </div>
                <div className="flex flex-col justify-center gap-y-4">
                  <Image
                    width={300}
                    height={60}
                    src={img3}
                    alt="Discussion"
                    className="rounded-lg w-40 3xl:w-48 h-auto"
                  />
                  <Image
                    width={300}
                    height={60}
                    src={img6}
                    alt="Mentor guiding"
                    className="rounded-lg w-40 3xl:w-48 h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Successstories />
        {/* <div className="w-[86%] mx-auto text-center flex flex-col items-center gap-y-12">
          <div className="font-bold inline-block text-[1.2rem] md:text-[1.4rem] lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] text-[#2A619D] leading-[100%] tracking-normal text-center align-middle border-b-[#2A619D] border-b-2"></div>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 w-full pb-6  gap-8">
            {alumniCard.map((ele) => {
              return (
                <div
                  key={ele.id}
                  className="h-64 3xl:gap-y-2 flex justify-center items-center flex-col"
                >
                  <div className="w-full h-2/3 flex justify-center items-center">
                    <img
                      src={ele.image}
                      className="w-36 h-36  3xl:w-44 3xl:h-44  "
                      alt="image"
                    />
                  </div>
                  <div className="w-full h-1/3 flex flex-col justify-around">
                    <div className="text-[12px] font-bold">{ele.name}</div>
                    <div className="text-[12px] text-[#FC7C05] font-bold">
                      {ele.department}
                    </div>
                    <div className="flex justify-center">
                      <img
                        src={ele.companyLogo}
                        className="h-auto w-28"
                        alt="image"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className='text-[#696A75] border border-[#696A75] text-[0.8rem] rounded-md py-2 px-4 inline-block'>
          Load More
           </div>
        </div> */}
      </div>
    </>
  );
};

export default SuccessStories;
