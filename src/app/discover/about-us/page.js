"use client";

import React, { useState, useEffect } from "react";
import { MdOutlineArrowBackIos } from "react-icons/md";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import { FaRegBuilding } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { IoCall } from "react-icons/io5";
import metadata from "../../../app/metadata.json";
import Link from "next/link";
import Image from "next/image";
// import Head from "next/head";
const group_img_About_us =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/about_us/group_img_About_us.webp";
const Rectangle_About_us =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/about_us/Rectangle_About_us.webp";
// export const metadata = {
//   title:"About Teks Academy - Software Training Experts",
//   description:"Discover Teks Academy’s mission, expert trainers & commitment to student success in Hyderabad."
// };
const branchImg2 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/ameerpet.webp";
const branchImg3 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/Hitec City 1.webp";
const branchImg4 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/Kukatpally 1.webp";
const branchImg5 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/dilsukh_nagar.webp";
const branchImg6 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/mehi.webp";
const branchImg7 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/Vizag.webp";
const branchImg8 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/bangalore_teks_academy.webp";
const branchImg1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/Secunderabad.webp";
const branches = [
  {
    id: 1,
    name: "Secunderabad",
    alt: "Secunderabad branch image",
    imageSrc: branchImg1,
    address:
      "H.no: 9-1-127/4, Flat No: 501 & 502, 5th Floor, Amsri Faust Building, S.D. Road, Secunderabad, Telangana 500025",
    mapLink: "https://maps.app.goo.gl/NHgBnjTc11wp2WUQ7",
    mobile: "92814 66365",
    url: "best-software-training-institute-secunderabad",
  },
  {
    id: 2,
    name: "Ameerpet",
    alt: "Ameerpet branch image",
    imageSrc: branchImg2,
    address:
      "Ground Floor (G2), Sree Swathi Anukar Building, Kumar Basti, 2nd besides of the Passport Office, AAA Mall Road, Ameerpet, Hyderabad, Telangana 500016",
    mapLink: "https://maps.app.goo.gl/DEJPLcRep2foBWXUA",
    mobile: "7815924610",
    url: "best-software-training-institute-ameerpet",
  },
  {
    id: 3,
    name: "Hitec City",
    alt: "Hitec City branch image",
    imageSrc: branchImg3,
    address:
      "Plot No. 30, 3rd Floor, Cyber Heights, H. No: 1, 99/64/30, Rohini Layout Rd, Madhapur, Hyderabad, Telangana 500018",
    mapLink: "https://maps.app.goo.gl/uDTBbgm23Meb4ZYTA",
    mobile: "78159 24622",
    url: "best-software-training-institute-hiteccity",
  },

  {
    id: 4,
    name: "Kukatpally",
    alt: "Kukatpally branch image",
    imageSrc: branchImg4,
    address:
      "2-22-293, Maruti Complex, Plot No 1, near KPHB Metro, Bhagya Nagar Colony, Kukatpally, Hyderabad, Telangana 500085",
    mapLink: "https://maps.app.goo.gl/rqc7zPPy5uFn718AA",
    mobile: "86884 08352",
    url: "best-software-training-institute-kukatpally",
  },
  {
    id: 5,
    name: "Dilsukhnagar",
    alt: "Dilsukhnagar branch image",
    imageSrc: branchImg5,
    address:
      "5th Floor, Padmavathi Complex, H.No. 16, 11-477/3/2/1, Dilsukh Nagar Main Rd, above Poornima Furnitures, opp. Pillar No 1521, Hyderabad, Telangana 500060",
    mapLink: "https://maps.app.goo.gl/Qmx1zFRAAQ8xRxq6A",
    mobile: "7815924700",
    url: "best-software-training-institute-dilsukhnagar",
  },
  {
    id: 6,
    name: "Mehdipatnam",
    alt: "Mehdipatnam branch image",
    imageSrc: branchImg6,
    address:
      "1st Floor, Safa Arcade, Asif Nagar, Mehdipatnam, Hyderabad, 500028",
    mapLink: "https://maps.app.goo.gl/xsxXrR3icySgjRer6",
    mobile: "98660 47567",
    url: "best-software-training-institute-mehdipatnam",
  },

  {
    id: 7,
    name: "Visakhapatnam",
    alt: "Visakhapatnam branch image",
    imageSrc: branchImg7,
    address:
      " 2nd floor, Isnar Plaza, 47-14-18/8, Main Rd, Opp. HDFC Bank, Dwaraka Nagar, Visakhapatnam, Andhra Pradesh 530016",
    mapLink: "https://maps.app.goo.gl/KKTvLKe9hmEgBhtF8",
    mobile: "91333 08352",
    url: "best-software-training-institute-visakhapatnam",
  },
  {
    id: 8,
    name: "Bangalore",
    alt: "Bangalore branch image",
    imageSrc: branchImg8,
    address:
      "First floor, Udipi Vaibhav, Subbaiah Reddy Colony, Aswath Nagar, Marathahalli, Bengaluru, Karnataka 560037",
    mapLink: "https://maps.app.goo.gl/izVbbyxCUguL8HoC8",
    mobile: "70754 63275",
    url: "best-software-training-institute-bangalore",
  },
  {
    id: 9,
    name: "Salem",
    alt: "Salem branch image",
    imageSrc: branchImg2,
    address: "D. No B 26 Rajaji street Swarnapuri Salem -636004 Tamilnadu",
    mapLink: "https://maps.app.goo.gl/NtBxRhe4qP3c1LRX8",
    mobile: "97885 77788",
    url: "best-software-training-institute-salem",
  },
];
const items = [
  {
    id: 1,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/about_us/Zaheer.webp",
    title: "Zaheeruddin",
    alt: "Zaheeruddin image",
    department: "MD & CEO",
  },
  {
    id: 2,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/about_us/person5.webp",
    title: "Bhaskar Saragadam",
    alt: "Bhaskar Saragadam image",
    department: "Project Manager",
  },
  {
    id: 3,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/about_us/Prathap.webp",
    title: "Prathap Kumar",
    alt: "Prathap Kumar image",
    department: "Regional Manager",
  },
  {
    id: 4,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Managers/nayeem.webp",
    title: "Abdul Nayeem",
    alt: "Abdul Nayeem image",
    department: "Operational Lead",
  },
  {
    id: 5,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Managers/Srinath.webp",
    title: "Sreenath Kandibanda",
    alt: "Sreenath Kandibanda image",
    department: "Branch Manager",
  },
  {
    id: 6,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Managers/shreya.webp",
    title: "Sreya Vudatha",
    alt: "Sreya Vudatha image",
    department: "Branch Manager",
  },
  {
    id: 7,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Managers/sai.webp",
    title: "Sai Kumar Korantla",
    alt: "Sai Kumar Korantla image",
    department: "Branch Manager",
  },
  {
    id: 8,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Managers/raheem.webp",
    title: "Raheem Shaik",
    alt: "Raheem Shaik image",
    department: "Branch Manager",
  },
  {
    id: 9,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Managers/divya.webp",
    title: "Divya Veludandi",
    alt: "Divya Veludandi image",
    department: "Branch Manager",
  },
  {
    id: 10,
    imgSrc:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Managers/Sowmya.webp",
    title: "Sowmya Nalla",
    alt: "Sowmya Nalla image",
    department: "Team Leader",
  },
];
const Aboutus = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState(1); // Default to 1 to avoid SSR issues
  // Detect screen width and set visible items on client
  useEffect(() => {
    document.title = `${metadata["aboutus "]?.dynamicTitle} `;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = `${metadata["aboutus "]?.description}`;
  }, [metadata?.aboutus?.dynamicTitle, metadata?.aboutus?.description]);

  useEffect(() => {
    const getVisibleItems = () => {
      if (window.innerWidth < 426) return 2;
      if (window.innerWidth < 769) return 3;
      if (window.innerWidth < 1025) return 4;
      if (window.innerWidth < 1441) return 5;
      return 5;
    };
    const handleResize = () => {
      setVisibleItems(getVisibleItems());
    };
    // Set initial value
    handleResize();

    // Update on window resize
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? items.length - visibleItems : prev - 1
    );
  };
  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % (items.length - visibleItems + 1));
  };
  return (
    <>
      <div className="w-full bg-white">
        <div className="main_container">
          <div className="text-center lg:mt-6 mt-4">
            <div className="">
              {/* <div className="3xl:text-[2.5rem] 2xl:text-[2rem] xl:text-[1.8rem] lg:text-[1.6rem] text-[1.4rem] font-bold text-center my-4">
                <span className="inline-block border-b-2 border-[#2A619D] text-[#2A619D] px-2">
                  About Us
                </span>
              </div> */}
              <div className="flex justify-center items-center w-full">
                <div className="relative w-fit flex flex-col">
                  <h1 className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                    <span className="text-[#2A619D]">About</span>
                    <span className="">&nbsp;Us</span>
                  </h1>
                  <svg
                    className="absolute top-8 sm:top-8 lg:top-10 w-full h-auto " // Increased width and height
                    viewBox="0 0 110 12"
                  >
                    <path
                      d="M0 10 Q80 -2 190 27"
                      stroke="orangered"
                      strokeWidth="0.9"
                      fill="transparent"
                      strokeLinecap="square"
                    />
                  </svg>
                </div>
              </div>
              <div className="pt-8 font-medium text-[29px] ">
                We're here to - &nbsp;
                <span className="text-[#FE543D]">
                  Guarantee your success
                </span>{" "}
              </div>
            </div>
            <div className="xl:mt-8 2xl:mt-8 mt-4 w-[94%] lg:w-[76%] xl:w-[70%] 2xl:w-[60%] 3xl:w-[960px]  mx-auto">
              {/* <div className="relative w-full">
                {" "}
                <Image
                  src={Rectangle_About_us}
                  width={1200}
                  height={200}
                  className="w-full"
                  alt="background image for about us content"
                />
                <div className="absolute  lg:font-light top-0 w-full left-0 3xl:p-7 2xl:p-[30px] xl:p-6 lg:p-4 md:p-3 sm:p-3 p-3 pt-2  text-white text-justify 4xl:text-[1.24rem] 3xl:text-[1.36rem]  2xl:text-[1.18rem] xl:text-[0.96rem] lg:text-[0.8rem] md:text-[9px] sm:text-[8px] text-[7px] xl:leading-[1.4rem] 2xl:leading-[1.8rem] 3xl:leading-[2.2rem] tracking-tight">
                  Teks Academy—the best software training institute in India,
                  delivering excellent training to its students over the decade.
                  In this journey, the prestigious milestone was reached by
                  collaborating with E&ICT Academy, IIT Guwahati. It offers
                  students access to world-class education and industry-relevant
                  training. This partnership combines IIT Guwahati's advanced
                  curriculum with Teks’ hands-on approach, equipping students
                  with cutting-edge skills and a competitive edge in the tech
                  industry, ensuring better job opportunities and career growth.
                </div>
              </div> */}
              <div className="w-[78%] mx-auto flex  justify-center items-center">
                <Image
                  src="https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_Stories/about_us.webp"
                  width={400}
                  height={200}
                  className="rounded-lg w-[800px] relative bottom-4 sm:bottom-5 md:bottom-6 lg:bottom-8 2xl:bottom-8 3xl:bottom-12"
                  alt="teksacademy traineers group photo"
                />
              </div>
            </div>
            <div className=" font-medium text-[29px] ">
              We're here for you - &nbsp;
              <span className="text-[#FE543D]">
                No matter where you are
              </span>{" "}
            </div>
            {/* map */}
            <div className="flex justify-center my-8 px-4 lg:px-0">
              <iframe
                src="https://www.google.com/maps/d/embed?mid=17eHdKZO3wbDDyALyF_GRQbOCyv_Mx_k&ehbc=2E312F"
                width="1100"
                height="580"
              ></iframe>
            </div>
            {/* map */}
          </div>
        </div>
      </div>
      <div className="w-full ">
        <section className="section">
          <ul>
            <li>
              <div className="flex main_container h-[450px] flex-col gap-y-4 my-4 pt-14">
                <div className="w-full p-4 font-semibold text-black">
                  <div className="text-[0.68rem] lg:text-[0.75rem] 2xl:text-[1.1rem] 3xl:text-[1.2rem]">
                    OUR MISSION :
                  </div>
                  <div className="text-[10px] lg:text-[0.8rem] xl:text-[12px] 2xl:text-[0.84rem] 3xl:text-[1rem] 2xl:leading-relaxed 3xl:leading-loose font-normal text-black">
                    Our transformative mission at Teks Academy- The best
                    software training institute in India is to empower students
                    and working professionals with the most advanced software
                    courses. We expertly ensure they acquire industry-relevant
                    skills and become job-ready. Our experiential learning
                    approach fosters deep technical expertise, while
                    comprehensive training includes aptitude classes and
                    personality development sessions to help students crack
                    interviews with confidence. By creating a dynamic learning
                    environment, we equip learners to excel in their careers.
                  </div>
                </div>
                <div className="w-full p-4 font-semibold text-black">
                  <div className=" text-[0.68rem] lg:text-[0.75rem] 2xl:text-[1.1rem] 3xl:text-[1.2rem]">
                    OUR VISION :
                  </div>
                  <div className="text-[10px] lg:text-[0.8rem] xl:text-[12px] 2xl:text-[0.84rem] 3xl:text-[1rem] 2xl:leading-relaxed 3xl:leading-loose font-normal text-black">
                    Our vision is to make modern technical education accessible
                    to every aspiring student, including those from non-English
                    medium backgrounds, rural areas, and financially weaker
                    sections. We aim to bridge the skill gap by providing
                    advanced training that aligns learning and hiring
                    communities. Beyond job readiness, we strive to foster a
                    network of skilled professionals and tech entrepreneurs,
                    enabling them to thrive in the competitive tech world. Tek
                    Academy is one of the top 5 best software training
                    institutes in Hyderabad that is visioned to contribute its
                    valuable efforts to the global digital economy
                  </div>
                </div>
              </div>
            </li>
            <li>
              <div className="w-full">
                <div className="main_container text-center mt-8 pb-4 xl:pb-6 lg:mt-6 h-auto flex flex-col items-center overflow-hidden">
                  {/* <div className="bg-gradient-to-r from-[#009FFF] to-[#2A619D] text-transparent bg-clip-text font-semibold 3xl:text-[2.5rem] 2xl:text-[2rem] xl:text-[1.8rem] lg:text-[1.6rem] text-[1.4rem] leading-[30px] xl:leading-[40px] 2xl:leading-[50px] 3xl:leading-[60px] tracking-wider">
                    Our Success Team                   
                  </div> */}
                  <div className="flex justify-center items-center w-full">
                    <div className="relative w-fit flex flex-col">
                      <h1 className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                        <span className="text-[#2A619D]">Our</span>
                        <span className="">&nbsp;Success Team</span>
                      </h1>
                      <svg
                        className="absolute top-8 sm:top-8 lg:top-10 w-full h-auto " // Increased width and height
                        viewBox="0 0 110 12"
                      >
                        <path
                          d="M0 10 Q80 -2 190 27"
                          stroke="orangered"
                          strokeWidth="0.9"
                          fill="transparent"
                          strokeLinecap="square"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="w-full py-4 lg:py-6 xl:py-8">
                    <div className="relative w-full overflow-hidden">
                      <div
                        className="flex transition-transform duration-500"
                        style={{
                          transform: `translateX(-${
                            currentIndex * (100 / visibleItems)
                          }%)`,
                        }}
                      >
                        {items.map((item, index) => (
                          <div
                            key={index}
                            className="flex-none flex flex-col w-fit bg-transparent items-center text-center"
                            style={{
                              minWidth: `calc((100% - ${
                                visibleItems - 1
                              }px) / ${visibleItems})`,
                            }}
                          >
                            <div className="h-full w-fit rounded-2xl flex flex-col justify-center items-center">
                              <div className="w-[160px] h-[170px] md:w-[180px] md:h-[190px] lg:w-[240px] lg:h-[280px] xl:w-[240px] xl:h-[300px] p-2">
                                <Image
                                  height={200}
                                  width={200}
                                  src={item.imgSrc}
                                  alt={item.alt}
                                  className="w-full h-full object-cover rounded-lg border-gray-200 border-2"
                                />
                              </div>
                              <div className="flex flex-col justify-center gap-[2px] items-center pb-4 mt-2 xl:pb-6">
                                <h3 className="font-semibold text-xs md:text-sm lg:text-base xl:text-lg 3xl:text-xl">
                                  {item.title}
                                </h3>
                                <h3 className="font-normal text-[10px] md:text-xs lg:text-sm xl:text-base 3xl:text-lg text-slate-600">
                                  {item.department}
                                </h3>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button
                        className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-700 text-white p-2 rounded-full"
                        onClick={goToPrevious}
                      >
                        <MdOutlineArrowBackIos className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6 3xl:w-8 3xl:h-8" />
                      </button>
                      <button
                        className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-700 text-white p-2 rounded-full"
                        onClick={goToNext}
                      >
                        <MdOutlineArrowForwardIos className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6 3xl:w-8 3xl:h-8" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </section>
        <div className="mt-4 lg:mt-8 xl:mt-14">
          <div className="bg-[#17254E] w-full py-4 lg:py-8">
            <div className="text-[#FFFFFF] text-center text-[2.3rem] border-gray-400 pb-6 md:pb-8 xl:pb-10 ">
              <h2 className="font-semibold py-2">Location Details</h2>
            </div>
            <div className="main_container">
              {/* Branches Section */}
              <div className="text-white w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 px-6 md:px-16 lg:px-8 xl:px-0 gap-y-6 md:gap-y-8 lg:gap-10 xl:gap-8 2xl:gap-10">
                {branches.map((branch, index) => (
                  <div
                    key={index}
                    className="bg-white h-[360px] 3xl:h-[440px] 3xl:pb-2 rounded-xl flex flex-col shadow-lg overflow-hidden"
                  >
                    {/* Branch Image */}
                    <Image
                      width={400}
                      height={200}
                      src={branch.imageSrc}
                      alt={branch.alt}
                      className="w-full h-44 3xl:h-52 object-cover"
                    />
                    {/* Branch Details */}
                    <div className="px-4 3xl:px-6 flex-grow py-3 flex flex-col justify-around">
                      <Link
                        href={`/branch/${branch.url}`}
                        className="flex items-center text-[#FE543D] text-xl 3xl:text-2xl font-semibold hover:underline"
                      >
                        <FaRegBuilding className="w-[22px] 3xl:w-7 3xl:h-5 scale-100 text-[#fe543d]" />
                        <div className="text-[#2a619d]" />
                        {branch.name}
                      </Link>

                      <p className="text-gray-600 text-[11px] 3xl:text-[14px] mt-2">
                        {branch.address}
                      </p>

                      <div className="mt-4 flex items-center justify-start gap-x-3">
                        <button className="flex justify-center items-center bg-white text-[#42445D] text-base 3xl:text-xl px-5 py-2 3xl:py-3 rounded-lg border border-gray-300 shadow-md transition w-[300px]">
                          <IoCall className="text-[#FE543D] text-xs 3xl:text-xl mr-2 " />
                          +91 {branch.mobile}
                        </button>

                        <Link
                          href={branch.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-[72px] 3xl:h-14 3xl:w-16 bg-sky-100 rounded-lg flex items-center justify-center"
                        >
                          <IoLocationSharp className="w-[22px] h-[35px] 3xl:w-7 3xl:h-9 md:w-5 md:h-7 scale-100 text-[#fe543d]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
                {/* <div className="lg:col-span-3"></div> */}
                {/**MAP POSITION */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Aboutus;
