import Coursepagebanner from "../../components/Coursepagebanner";
import Partners from "@/app/components/Partners";
import Accordian from "@/app/components/Accordian";

import Excel from "@/app/components/Excel";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";

import Partnershiptabs from "@/app/components/Partnershiptabs";
import Workingprofessinal from "@/app/components/Workingprofessional";
import Successstories from "@/app/components/Successstories";
import Tshirtsection from "@/app/components/Tshirtsection";

import { title } from "process";
import Coursefee from "@/app/components/Coursefee";

import Head from "next/head";
import { TiStar } from "react-icons/ti";
import Link from "next/link";
const courseData = {
  Rating: "4.7",
  Reviews: "1562 Reviews",
  coursename: "Business-Analyst",
  Development_Course: "Business Analyst Training in Hyderabad",
  Course_list: [
    "Master Excel, SQL, and Power BI for data analysis ",
    "Learn to interpret data using predictive techniques ",
    "Explore dashboard creation and data visualization",
    "Understand business KPIs and performance measurement ",
    "Apply machine learning to enhance business strategies ",
    "Build a professional portfolio with advanced projects",
  ],
};
export const metadata = {
  title: "Business Analyst Course in Hyderabad | Training with Placement",
  description:
    "Join the top Business Analyst Course in Hyderabad with placement support, real-time projects, and expert coaching. Learn business analytics skills online or offline.",
};
const businessAnalyticsFAQs = [
  {
    title: "What is Business Analytics?",
    content:
      "Business Analytics uses data analysis tools and techniques to help organizations make better business decisions.",
  },
  {
    title: "What skills will I learn in this course?",
    content:
      "You will learn data analysis, statistical techniques, data visualization, and business decision-making strategies.",
  },
  {
    title: "Is coding required for this course?",
    content:
      "Basic knowledge of Excel and statistical tools is recommended, but coding is not mandatory.",
  },
  {
    title: "Can I get a job after completing this course?",
    content:
      "Yes, Teks Academy provides job assistance, including interview preparation and placement support, to help you land roles like Data Analyst, Business Analyst, and Operations Analyst.",
  },
  {
    title: "What are the career prospects in Business Analytics?",
    content:
      "There is high demand in industries like finance, healthcare, retail, and consulting.",
  },
  {
    title: "Is Business Analytics the same as Data Science?",
    content:
      "No, Business Analytics focuses more on business decision-making, while Data Science covers a broader range of topics, including machine learning and AI.",
  },
  {
    title: "How long is the course?",
    content:
      "The course duration is typically 2-3 months, depending on the schedule.",
  },
  {
    title: "Will I learn any tools in this course?",
    content: "Yes, you will learn tools like Excel, Power BI, Tableau, and R.",
  },
  {
    title: "Is this course suitable for beginners?",
    content:
      "Yes, the course is designed for beginners with basic data skills.",
  },
  {
    title:
      "What is the difference between Business Analytics and Data Analysis?",
    content:
      "Business Analytics focuses on insights to improve business strategies, while Data Analysis is about finding patterns in data.",
  },
  {
    title: "Is this course available online?",
    content: "Yes, the course is available both online and in-class.",
  },
  {
    title: "What is the eligibility for this course?",
    content:
      "Anyone with a basic understanding of mathematics and business can join this course.",
  },
  {
    title: "Are there any certifications offered?",
    content: "Yes, Teks Academy offers a certification upon course completion.",
  },
  {
    title: "Will I get a job after completing the course?",
    content:
      "Teks Academy provides job assistance, including resume building, interview preparation, and access to job leads, helping you secure employment.",
  },
  {
    title: "What is the fee structure for this course?",
    content:
      "The fee varies based on the course level; please contact us for more details.",
  },
];
const businessAnalyticsMostSearched = [
  "Best Business Analytics course in Hyderabad",
  "Business Analytics training with placement",
  "Business Analytics course for freshers",
  "Business Analytics certification course",
  "Business Analytics course online",
  "Top Business Analytics course in India",
  "Business Analytics course with real time projects",
  "Business Analytics training institute near me",
  "Business Analytics with Excel and Power BI",
  "Business Analytics and Data Science course",
  "Business Analytics course with internship",
];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Business Analyst Training in Hyderabad",
  "description":
    "Join the top Business Analyst Course in Hyderabad with placement support, real-time projects, and expert coaching. Learn business analytics skills online or offline.",
  "url":
    "https://teksacademy.com/courses/best-business-analytics-course-training-institute",

  "provider": {
    "@type": "Organization",
    "name": "Teks Academy",
    "url": "https://teksacademy.com",
    "logo":
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.webp",
    "address": {
      "@type": "PostalAddress",
      "streetAddress":
        "5th Floor, Amsri Faust Building, Sarojini Devi Rd, Opposite Pista House",
      "addressLocality": "Secunderabad",
      "addressRegion": "Telangana",
      "postalCode": "500025",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "1800-120-4748",
      "contactType": "customer service"
    }
  },

  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": ["Offline", "Online"],
    "location": {
      "@type": "Place",
      "name": "Teks Academy - Multiple Branches",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Hyderabad, Vizag, Bangalore",
        "addressLocality": "Hyderabad, Vizag, Bangalore",
        "addressRegion":
          "Telangana, Andhra Pradesh, Karnataka",
        "addressCountry": "IN"
      }
    }
  },

  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "1562"
  },

  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Jakkula Kalyan"
      },
      "reviewBody":
        "Teks Academy's Business Analytics course gave me practical skills, expert mentorship, and real-world projects. I now feel confident to tackle analytics challenges in my career.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      }
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Vikranth Kumar"
      },
      "reviewBody":
        "I appreciated the constant support from instructors at Teks Academy. They clarified every doubt and motivated me to excel in Business Analytics.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      }
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Jaligam Prakash"
      },
      "reviewBody":
        "Completing the Business Analytics course at Teks Academy was a rewarding experience. The skills and confidence I gained have opened new career opportunities for me.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      }
    }
  ]
};


export default function BusinessAnalytics() {
  // useEffect(() => {
  //   document.title = `${metadata?.title}`;

  //   let metaDescription = document.querySelector('meta[name="description"]');

  //   if (!metaDescription) {
  //     metaDescription = document.createElement('meta');
  //     metaDescription.name = 'description';
  //     document.head.appendChild(metaDescription);
  //   }
  //   metaDescription.content = metadata?.description;
  // },[metadata?.title, metadata?.description])
  return (
    <>
       <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
      <div>
        <div>
          <Coursepagebanner courseData={courseData} />
          <Partners />
        </div>
      </div>
      <section className="section">
        <ul>
          {/* <li>
            <Partnershiptabs />
          </li>
          <li>
            <Tshirtsection />
          </li> */}
          <li>
            <div className="flex flex-col py-16 gap-3 main_container mx-auto ">
              <div>
                <h2 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-center">
                  Turn Data into Powerful Decisions
                  <br />
                  Get Certified from the Best Business Analytics Training
                  Institute in Hyderabad!
                </h2>
              </div>
              <div className="flex space-y-6">
                <div className="text-left text-xl ">
                  <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Are you mindful of the recording of companies making smart
                    decisions with Insight? Business Analytics is the link
                    between data and strategy. From customer behavior to market
                    trends, Business Analytics has offered organizations the
                    ability to resolve profound real-world problems with numbers
                    and insights. Therefore, if you wish to turn data into
                    action, this Business Analytics course in Hyderabad is the
                    gateway to a future-proof career. Join one of the finest
                    business analytics training institutes in Hyderabad and
                    learn practical skills, get expert mentorship, and earn an
                    industry-recognized certification that sets you apart. This
                    program does not only teach you the tools for working with
                    data; it also teaches you how to think like a business
                    analyst--strategically, analytically, and based on data.
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-center mt-7 lg:pl-8 2xl:pl-0">
                <Link
                  href={`/forms/request-call-back${
                    courseData === false
                      ? ""
                      : `?course=${encodeURIComponent(courseData.coursename)}`
                  }`}
                >
                  <div className="lg:px-8 2xl:px-1 px-7">
                    <button
                      className="bg-[#FE543D]  text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9 
                      2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                  rounded-lg flex justify-center items-center font-normal"
                    >
                      Request Call Back
                    </button>
                  </div>
                </Link>
              </div>
            </div>
          </li>
          <li>
            <Excel />
          </li>
          <li>
            <Nutshell courseData={courseData} />
          </li>
          <li>
            {/* paragraph 2 */}
            <div className="flex flex-col py-16 gap-4 main_container mx-auto ">
              <div>
                <h2 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-center">
                  Advance Your Skills with Business Analytics Online Training!
                </h2>
              </div>
              <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Want to master analytics at your own pace? The Business
                Analytics Online/Offline Training is intended for the person
                seeking complete flexibility when it comes to learning. You gain
                actual exposure to the tools and methods of application from
                industry experts as they come to you with the most coveted of
                all.
              </div>

              <div className="text-left lg:text-xl  xs:pl-4 3xl:leading-9 font-medium sm:px-4 md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                You'll explore key areas like:
              </div>
              <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md  text-[#FE543D] mr-2  " />
                Excel for Data Analysis
              </span>
              <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                SQL for Data Extraction
              </span>
              <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Data Visualization with Power B
              </span>
              <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Descriptive and Predictive Analytic
              </span>
              <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Business Intelligence Techniques
              </span>
              <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Data-Driven Decision Making
              </span>
              <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Dashboard Creation and Storytelling
              </span>
              <div className="text-justify xs:pl-4 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Whether you want to become a data analyst, business consultant,
                or decision scientist, this course will equip you with job-ready
                skills and confidence
              </div>
              <div className="w-full flex justify-center mt-7 lg:pl-8 2xl:pl-0">
                <Link
                  href={`/discover/contact-us?course=${encodeURIComponent(
                    courseData?.coursename || ""
                  )}`}
                >
                  <div className="lg:px-8 2xl:px-1 px-7">
                    <button
                      className="bg-[#FE543D]  text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9 
                      2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                  rounded-lg flex justify-center items-center font-normal"
                    >
                      Contact Us
                    </button>
                  </div>
                </Link>
              </div>
            </div>
          </li>
          <li>
            <Workingprofessinal courseData={courseData} />
          </li>
          <li>
            <Hiringcompanies courseData={courseData}/>
          </li>
          <li>
            {/* paragraph 3 */}
            <div className="flex flex-col py-16 gap-4 main_container mx-auto ">
              <div>
                <h2 className="text-center text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium leading-tight">
                  Why Teks Academy is the Best Choice for Business Analytics?
                </h2>
              </div>
              <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Looking for a business analytics course with placement support?{" "}
                <a
                  href="https://teksacademy.com/"
                  className="text-[#2A619D]  hover:border-b-2  hover:border-[#2A619D] "
                >
                  Teks Academy
                </a>{" "}
                ensures you're not just trained — you're employable. Our
                expert-designed curriculum is aligned with current industry
                standards and includes real-time projects, resume building, mock
                interviews, and personalized career guidance.From mastering
                Excel to building Power BI dashboards, we prepare you for
                real-world roles in marketing, finance, operations, and more. If
                you're serious about building a successful analytics career,
                Teks Academy is your launchpad — the trusted name for Business
                Analytics course in Hyderabad.
              </div>

              <div className="mt-8 mb-5 flex justify-start text-center xs:pl-4 md:pl-6 lg:pl-0">
                <Link
                  href={`/forms/syllabus?course=${encodeURIComponent(
                    courseData.coursename || ""
                  )}`}
                >
                  <button
                    className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9
                      2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                  rounded-lg flex justify-center items-center font-normal"
                  >
                    Download&nbsp;Syllabus
                  </button>
                </Link>
              </div>
            </div>
          </li>
          <li>
            <Successstories />
          </li>
          <li>
            <Coursefee courseName={courseData.coursename} cardSection={false} />
          </li>
          <li>
            <Accordian data={businessAnalyticsFAQs} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-business-analytics-course-training-institute"
              terms={businessAnalyticsMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
