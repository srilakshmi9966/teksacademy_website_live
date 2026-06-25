"use client";
// import "../componentsCss/stories.css";
import { useEffect, useState } from "react";
import { RiPieChartLine } from "react-icons/ri";
import { LuGraduationCap } from "react-icons/lu";
import placedStudents from '../successStoriesCards/placedStudents.json';
import learningExperience from '../successStoriesCards/learningExperience.json';
import hiringPartners from '../successStoriesCards/hiringPartners.json';
import { usePathname } from "next/navigation";
import Link from "next/link";


const img1 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img1.webp";
const img2 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img2.webp";
const img3 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img3.webp";
const img4 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img4.webp";
const img5 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img5.webp";
const img6 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_stories_home/img6.webp";
const person1 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person1.webp";
const person2 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person2.webp";
const person5 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person5.webp";
const person7 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person7.webp";
const person8 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person8.webp";
const person10 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person10.webp";
const person12 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person12.webp";
const person13 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person13.webp";
const person14 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person14.webp";
const person15 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person15.webp";
const person16 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person16.webp";
const person17 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person17.webp";
const person18 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person18.webp";
const person19 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person19.webp";
const person20 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person20.webp";
const person21 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person21.webp";
const person22 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person22.webp";
const person23 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person23.webp";
const person24 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person24.webp";
const person25 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person25.webp";
const person26 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person26.webp";
const person27 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person27.webp";
const person28 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person28.webp";
const person29 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person29.webp";
const person30 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person30.webp";
const person31 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person31.webp";
const person32 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person32.webp";
const person33 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person33.webp";
const person34 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person34.webp";
const person35 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/person35.webp";
const Adobe_Corporate_Logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/Adobe_Corporate_Logo.webp";
const geovista_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/geovista_logo.webp";
const honeyygroup = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/honeyygroup.webp";
const kapil_it_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/kapil_it_logo.webp";
const microsoft_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/alumni/microsoft_logo.webp";
const Accenture = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Accenture.png.webp";
const Amazon_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Amazon_logo.png.webp";
const capgemini = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/capgemini.webp";
const hcl_company_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_Stories/hcl_company_logo.webp"
const Cognizant_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Cognizant_logo.webp.webp"
const Cyient_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Cyient_logo.webp.webp"
const Deloitte_Logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Deloitte_Logo.webp"
const delta = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/delta.webp"
const Infosys_logo = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Infosys_logo.webp"
const s4 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/s4.webp"
const se = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/se.webp"
const Toyota = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/Toyota.webp"
const logo_bg = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/logos/logo_bg.png.webp"
const alumniCard = [
  {
    id: 1,
    image: person1,
    name: "PRIYA",
    alt: "PRIYA-teksacademy 3dsMAX  course",
    department: "Elevation Designer",
    companyLogo: geovista_logo,
  },
  {
    id: 2,
    image: person2,
    name: "MAHESH",
    alt: "MAHESH-teksacademy 3dsMAX course",
    department: "Design Engineer",
    companyLogo: honeyygroup,
  },
  {
    id: 7,
    image: person7,
    name: "RUPESH ",
    alt: "RUPESH-teksacademy Auto CAD ",
    department: "BIM Modeler",
    companyLogo: honeyygroup,
  },
  {
    id: 8,
    image: person8,
    name: "SANATH CHANDRAN",
    alt: "SANATH CHANDRAN-teksacademy 3ds MAX course",
    department: "Designer",
    companyLogo: kapil_it_logo,
  },
  {
    id: 10,
    image: person10,
    name: "SALMA",
    alt: "SALMA-teksacademy full stack course",
    department: "Developer",
    companyLogo: Accenture,
  },
  {
    id: 12,
    image: person12,
    name: "ADNAN KHAN",
    alt: "ADNAN KHAN -teksacademy salesforce course",
    department: "Sales Force Administration",
    companyLogo: capgemini,
  },
  {
    id: 13,
    image: person13,
    name: " SAILAJA",
    alt: "SAILAJA -teksacademy digital marketing course",
    department: "Digital Marketing",
    companyLogo: Amazon_logo,
  },
  {
    id: 14,
    image: person14,
    name: "N JAGADEESH",
    alt: "N JAGADEESH-teksacdemy full stack java course",
    department: "Developer",
    companyLogo: microsoft_logo,
  },
  {
    id: 15,
    image: person15,
    name: "NIKHILA A",
    alt: "NIKHILA A-teksacademy full stack python course",
    department: "Full Stack Developer",
    companyLogo: Adobe_Corporate_Logo,
  },
  {
    id: 5,
    image: person5,
    name: "DILEEP",
    alt: "DILEEP-teksacademy AutoCAD course",
    department: "CAD Engineer",
    companyLogo: honeyygroup,
  },
  {
    id: 16,
    image: person16,
    name: "SHANMUKH",
    alt: "SHANMUKH -teksacademy 3dsMAX course",
    department: "Design Engineer",
    companyLogo: geovista_logo,
  },
  {
    id: 17,
    image: person17,
    name: "RAVI TEJA",
    alt: "RAVI TEJA-teksacsdemy data analytics course",
    department: "Data Analyst",
    companyLogo: Toyota,
  },
  {
    id: 18,
    image: person18,
    name: " VAMSHI",
    alt: "VAMSHI -teksacademy UI/UX Designer course",
    department: "UI/UX Designer",
    companyLogo: kapil_it_logo,
  },
  {
    id: 19,
    image: person19,
    name: "VINOD",
    alt: "VINOD-teksacademy software testing course",
    department: "Testing",
    companyLogo: microsoft_logo,
  },
  {
    id: 20,
    image: person20,
    name: "G SAIRAM",
    alt: "G SAIRAM -teksacademy AutoCAD course",
    department: "3D BIM Modeller",
    companyLogo: honeyygroup,
  },
  {
    id: 21,
    image: person21,
    name: "AZHARUDDIN",
    alt: "AZHARUDDIN -teksacademy software testing course",
    department: "Testing",
    companyLogo: logo_bg,
  },
  {
    id: 22,
    image: person22,
    name: "ANAND",
    alt: "ANAND -teksacademy 3dsMAX course",
    department: "SP 3D Engineer",
    companyLogo: honeyygroup,
  },
  {
    id: 23,
    image: person23,
    name: "TEJA REDDY",
    alt: "TEJA REDDY teksacademy REVIT Modeller course",
    department: "REVIT Modeller",
    companyLogo: kapil_it_logo,
  },
  {
    id: 24,
    image: person24,
    name: "NAGENDHRA BABU",
    alt: "NAGENDHRA BABU -teksacademy REVIT Modeller course",
    department: "REVIT Modeller",
    companyLogo: honeyygroup,
  },
  {
    id: 25,
    image: person25,
    name: "C RAVI",
    alt: "C RAVI -teksacademy full stack python course",
    department: "Developer",
    companyLogo: Accenture,
  },
  {
    id: 26,
    image: person26,
    name: "CH BRAHMAM",
    alt: "CH BRAHMAM -teksacademy full stack java course",
    department: "Software Engineer",
    companyLogo: Amazon_logo,
  },
  {
    id: 27,
    image: person27,
    name: "A RANJITH",
    alt: "A RANJITH -teks academy AWS&DEVOPS course",
    department: "Cloud Computing",
    companyLogo: capgemini,
  },
  {
    id: 28,
    image: person28,
    name: "BINDU MADHAVI",
    alt: "BINDU MADHAVI-teks acdademy frontend course",
    department: "Web Development",
    companyLogo: kapil_it_logo,
  },
  {
    id: 29,
    image: person29,
    name: "RAJESWARI",
    alt: "RAJESWARI-teks academy AutoCAD coures",
    department: "Jr BIM Modeller",
    companyLogo: honeyygroup,
  },
  {
    id: 30,
    image: person30,
    name: "SUBHAM ",
    alt: "SUBHAM -teksacademy full stack java course",
    department: "Jr Developer",
    companyLogo: microsoft_logo,
  },
  {
    id: 31,
    image: person31,
    name: "RAMANA BABU",
    alt: "RAMANA BABU-teks academmy Auto CAD course",
    department: "Jr BIM Modeller",
    companyLogo: geovista_logo,
  },
  {
    id: 32,
    image: person32,
    name: "HARI KRISHNA B",
    alt: "HARI KRISHNA B-teks academy AWS & DEVOPS course",
    department: "AWS Engineer",
    companyLogo: Toyota,
  },
  {
    id: 33,
    image: person33,
    name: "SAI RAGHAVA",
    alt: "SAI RAGHAVA -teks academy full stack java course ",
    department: "Jr Developer",
    companyLogo: Amazon_logo,
  },
  {
    id: 34,
    image: person34,
    name: "VENKATESH",
    alt: "VENKATESH -teks academy AWS & DEVOPS course",
    department: "Cloud Engineer",
    companyLogo: microsoft_logo,
  },
  {
    id: 35,
    image: person35,
    name: "RAVALI A",
    alt: "RAVALI A-teks academy Data Analyst course",
    department: "Data Analyst",
    companyLogo: hcl_company_logo,
  },
];
const tabs = [
  {
    id: "Learningexperience",
    label: "Learning\u00A0Experience",
    icon: <LuGraduationCap />,
  },
  {
    id: "Placedstudents",
    label: "Placed\u00A0Students",
    icon: <RiPieChartLine />,
  }
  // {
  //   id: "Hiringpartners",
  //   label: "Hiring\u00A0Partners",
  //   icon: <LuFileChartLine />,
  // },
];
export default function Successstories() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const pathname = usePathname();
  const lastPart = pathname.split("/").pop();
  const [storiesState, setStoriesState] = useState([]);
  const [activeTab, setActiveTab] = useState("Learningexperience");

  useEffect(() => {
    if (lastPart) {
      if (activeTab === "Learningexperience") {
        setStoriesState(learningExperience[lastPart] === undefined
          ? learningExperience["HOMEPAGE"]
          : learningExperience[lastPart])
      }
      else if (activeTab === "Placedstudents") {
        setStoriesState(placedStudents[lastPart] === undefined
          ? placedStudents["HOMEPAGE"]
          : placedStudents[lastPart])
      }
      else if (activeTab === "Hiringpartners") {
        setStoriesState(hiringPartners[lastPart] === undefined
          ? hiringPartners["HOMEPAGE"]
          : hiringPartners[lastPart])
      }
      else {

        const home = "HOMEPAGE";
        if (activeTab === "Learningexperience") {
          setStoriesState(learningExperience[home])
        }
        else if (activeTab === "Placedstudents") {
          setStoriesState(placedStudents[home])
        }
        else if (activeTab === "Hiringpartners") {
          setStoriesState(hiringPartners[home])
        }
      }
    }
    else {
      const home = "HOMEPAGE";
      if (activeTab === "Learningexperience") {
        setStoriesState(learningExperience[home])
      }
      else if (activeTab === "Placedstudents") {
        setStoriesState(placedStudents[home])
      }
      else if (activeTab === "Hiringpartners") {
        setStoriesState(hiringPartners[home])
      }
    }
  }, [lastPart, activeTab]);
  const importImage = (imageName) => {
    try {
      return `https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_Stories/${imageName}`;
    } catch (error) {
      console.error(`Image not found: ${imageName}`);
      return null;
    }
  };
  const importUrl = (videoName) => {
    try {
      return `https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/success_stories_videos/${videoName}`;
    } catch (error) {
      console.error(`Image not found: ${videoName}`);
      return null;
    }
  };
  // const importLocalImages= (imageName) => {
  //   try {
  //     return `https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/success_Stories/${imageName}`;
  //   } catch (error) {
  //     console.error(`Image not found: ${imageName}`);
  //     return null;
  //   }
  // };
  const updatedStoriesState = storiesState?.map((item) => ({
    ...item,
    // ...(item.check? {cardImage:importLocalImages(item?.cardImage)}:{cardImage:importImage(item?.cardImage)}),
    cardImage: importImage(item?.cardImage),
    ...(item.url ? { url: importUrl(item.url) } : {}),
  }));
  const updatedLearningExperience = storiesState?.map(
    (item) => ({
      ...item,
      // ...(item.check? {cardImage:importLocalImages(item?.cardImage)}:{cardImage:importImage(item?.cardImage)}),
      cardImage: importImage(item?.cardImage),
      ...(item.url ? { url: importUrl(item.url) } : {}),
    })
  );
  const updatedHiringPartners = storiesState?.map((item) => ({
    ...item,
    // ...(item.check? {cardImage:importLocalImages(item?.cardImage)}:{cardImage:importImage(item?.cardImage)}),
    cardImage: importImage(item?.cardImage),
    ...(item.url ? { url: importUrl(item.url) } : {}),
  }));
  return (
    <>
      <div className="main_container w-full 3xl:py-8 2xl:py-6 xl:py-4 lg:py-3 py-2 overflow-hidden">
        <div className={`flex w-full flex-col items-center`}>
          {/* Heading */}
          {lastPart != "success-stories" && (
            <div className="relative px-2 pb-2 lg:pb-4 xl:mb-6 2xl:mb-4 3xl:mb-10 flex flex-col items-center">
              <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                <span className="text-[#2A619D]">Our Success&nbsp;</span>
                <span>Stories</span>
              </div>
              <svg
                className="absolute top-[1.7rem] lg:top-[2rem] xl:top-[2.2rem] w-10/12 h-auto" // Increased width and height
                viewBox="0 0 110 12"
              >
                <path
                  d="M0 10 Q110 -4 190 30"
                  stroke="orangered"
                  strokeWidth="0.5"
                  fill="transparent"
                  strokeLinecap="square"
                />
              </svg>
            </div>
          )}
          {/* Tab Navigation */}
          {lastPart != "" ? (
            <>
              <div className="flex border-gray-200 gap-x-1 md:gap-x-4 lg:gap-x-6 xl:gap-x-8 2xl:gap-x-10 3xl:gap-x-12 lg:mt-4 ">
                {tabs?.map((tab) => (
                  <div
                    key={tab.id}
                    className={`flex pb-2 lg:pb-3 sm:gap-x-1 border-b-2 border-b-solid ${activeTab === tab.id
                      ? "text-[#2a619d] border-b-[#2a619d]"
                      : "text-[#707070] border-transparent"
                      }`}
                  >
                    {tab?.icon}
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className="font-medium leading-none tracking-normal text-center capitalize text-[0.65rem] sm:text-[0.8rem] lg:text-[1rem] xl:text-[1.2rem] 2xl:text-[1.3rem] 3xl:text-[1.4rem] transition"
                    >
                      {tab?.label}
                    </button>
                  </div>
                ))}
              </div>
              <hr className="w-full border-[#cacaca]" />
            </>
          ) : (
            <div className="flex flex-wrap justify-center gap-4 lg:gap-[3rem] 3xl:gap-[4rem]">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-8 w-36 2xl:w-[11rem] 2xl:h-9 3xl:h-11 3xl:w-[13.5rem] rounded-lg font-normal text-[0.8rem] 2xl:text-[1rem] 3xl:text-[1.2rem] shadow-md transition ${activeTab === tab.id
                    ? "bg-[#2a619d] text-white"
                    : "bg-white text-[#2a619d] hover:bg-[#2a619d] border-[#2a619d] border hover:text-white"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
          {/* Tab Content */}
          {activeTab === "Placedstudents" && (
            <>
              <div className="marquee_sucess_content w-full flex justify-center items-center mt-6 lg:mt-8 2xl:mt-12 3xl:mt-14">
                <div className="grid grid-cols-4 gap-4 lg:gap-6 2xl:gap-10 3xl:gap-11 4xl:gap-12">

                  {updatedStoriesState?.map((ele) => {
                    return ele.hasOwnProperty("url") ? (
                      <div key={ele?.id} className="cursor-pointer" onClick={() => setSelectedVideo(ele.url)} >
                        <img src={ele?.cardImage} alt={ele?.alt} className="" />
                      </div>
                    ) : (
                      <div key={ele?.id}>
                        <img src={ele?.cardImage} alt={ele?.alt} className="" />
                      </div>
                    );
                  })}
                </div>
              </div>
              {lastPart == 'success-stories' &&
                (<div className="w-full mx-auto text-center flex flex-col items-center gap-y-12">
                  <div className="font-bold inline-block text-[1.2rem] md:text-[1.4rem] lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] text-[#2A619D] leading-[100%] tracking-normal text-center align-middle border-b-[#2A619D] border-b-2"></div>
                  <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 w-full pb-6  gap-8">
                    {alumniCard.map((ele) => {
                      return (
                        <div
                          key={ele.id}
                          className="h-64 3xl:gap-y-2 flex justify-center items-center flex-col "
                        >
                          <div className="w-full h-2/3 flex justify-center items-center">
                            <img
                              src={ele.image}
                              className="w-36 h-36  3xl:w-44 3xl:h-44  "
                              alt={ele.alt}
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
                  <button
                    className="bg-[#FE543D] text-white text-4 flex justify-center items-center w-fit h-10 p-4 rounded-lg cursor-default"
                  >
                    More than 75% of student's got placed...
                  </button>
                </div>)}
            </>
          )}
          {activeTab === "Learningexperience" && (
            <>
              <div className="marquee_sucess_content flex justify-center items-center w-full mt-6 lg:mt-8 2xl:mt-12 3xl:mt-14">
                {/* {console.log(updatedLearningExperience,'dfkslkjf')} */}
                {/* {console.log(updatedLearningExperience,'dfkjslkf')} */}
                <div className="grid grid-cols-4 gap-4 lg:gap-6 2xl:gap-10 3xl:gap-11 4xl:gap-12">
                  {updatedLearningExperience?.map((ele) => {
                    return ele.hasOwnProperty("url") ? (
                      <div key={ele?.id} className="cursor-pointer" onClick={() => setSelectedVideo(ele.url)}>
                        <img src={ele?.cardImage} alt={ele?.alt} className="" />
                      </div>
                    ) : (
                      <div key={ele?.id}>
                        <img src={ele?.cardImage} alt={ele?.alt} className="" />
                      </div>
                    );
                  })}
                </div>
              </div>
              {
                lastPart === 'success-stories' && (<div className="flex justify-center items-center mt-6 text-xl font-bold ">
                  <div className="pt-6 pb-4">
                    <button
                      className="bg-[#FE543D] text-white text-sm md:text-md flex justify-center items-center w-fit h-10 p-6 rounded-lg    "
                    >
                      We have trained 48,000+ student's...
                    </button>
                  </div>
                </div>)
              }
            </>
          )}
          {activeTab === "Hiringpartners" && (
            <div className="marquee_sucess_content flex justify-center items-center w-full mt-6 lg:mt-8 2xl:mt-12 3xl:mt-14">
              <div className="grid grid-cols-4 gap-4 lg:gap-6 2xl:gap-10 3xl:gap-11 4xl:gap-12">
                {updatedHiringPartners?.map((ele) => {
                  return ele.hasOwnProperty("url") ? (
                    <div key={ele?.id} className="cursor-pointer" onClick={() => setSelectedVideo(ele.url)}>
                      <img src={ele?.cardImage} alt={ele?.alt} className="" />
                    </div>
                  ) : (
                    <div key={ele?.id}>
                      <img src={ele?.cardImage} alt={ele?.alt} className="" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}{
            lastPart != "success-stories" && (
              <Link
                href={"/success-stories"}
                className="py-1 px-2 2xl:pt-1 2xl:px-3 3xl:pt-2 my-4 lg:mt-6 2xl:mt-8 3xl:mt-12 w-auto h-auto rounded-lg text-[0.7rem] sm:text-[0.8rem] lg:text-[0.85rem] xl:text-[0.94rem] 2xl:text-[1rem] 3xl:text-[1.2rem] leading-[30px] tracking-[-0.01em] text-center shadow-md transition bg-white text-[#2a619d] hover:bg-[#2a619d] border-[#2a619d] border hover:text-white"
              >
                View More Success Stories
              </Link>)}
          {/* <img src={`${require("../../../assets/img/success_Stories/harsha_vardhan_fp_tc.webp").default.src}`} className="w-24 h-24" alt="demo" /> */}
        </div>
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="absolute h-[60%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg">
              <button
                onClick={() => setSelectedVideo(null)}
                className="cursor-pointer text-white w-full text-right p-1 pr-2 text-xl font-bold"
              >
                ✖
              </button>
              <video
                autoPlay
                loop
                className="rounded-lg w-full h-full"
              >
                {/* {console.log(selectedVideo,'ieifjdf')} */}
                <source
                  // src={selectedVideo}
                  src={selectedVideo}
                  type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}
        {/* <video src={akshitabvideo} className="w-24 h-24"></video> */}
        {/* <video
        autoPlay
        loop
          className="rounded-lg w-56 h-96 border-2"
        >
          <source src="/videossection/success_stories_videos/success_video_demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video> */}
      </div>
    </>
  );
}