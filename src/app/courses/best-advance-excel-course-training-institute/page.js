import Accordian from "@/app/components/Accordian";
import Coursepagebanner from "@/app/components/Coursepagebanner";
import Excel from "@/app/components/Excel";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";
import Partners from "@/app/components/Partners";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Successstories from "@/app/components/Successstories";
import Workingprofessinal from "@/app/components/Workingprofessional";
import Tshirtsection from "@/app/components/Tshirtsection";
import Head from "next/head";
import { TiStar } from "react-icons/ti";
import Coursefee from "@/app/components/Coursefee";
import Link from "next/link";



export const metadata = {
  title: "Advanced Excel Training in Hyderabad | Certification Course",
  description:
    "Master Excel with advanced training in Hyderabad covering formulas, functions, dashboards, pivot tables, and data analysis. Strengthen your Excel skills.",
};
export default function Advancedexcel() {
  const advancedExcelFAQs = [
    {
      title: "What is Advanced Excel and how is it different from basic Excel?",
      content:
        "Advanced Excel refers to mastering the higher-level functions and features of Excel that go beyond the basics of data entry, formatting, and simple formulas. It includes features like PivotTables, advanced formulas (like INDEX/MATCH), data analysis tools, VBA (Visual Basic for Applications), Power Query, and more. While basic Excel covers essential functions, Advanced Excel is designed to help users analyze data, automate tasks, and create complex reports with ease.",
    },
    {
      title: "Who should take an Advanced Excel course?",
      content:
        "This course is perfect for professionals who use Excel regularly and want to enhance their skills to work more efficiently. It’s ideal for business analysts, financial analysts, project managers, marketers, data analysts, and anyone who deals with large datasets and needs to automate and streamline their workflow.",
    },
    {
      title: "What are the key skills I’ll learn in an Advanced Excel course?",
      content:
        "You will learn to work with complex formulas (like VLOOKUP, INDEX/MATCH, and array formulas), create PivotTables and PivotCharts, automate tasks using VBA, manage and analyze large datasets, and create dynamic reports with tools like Power Query and Power Pivot.",
    },
    {
      title: "How long does it take to master Advanced Excel?",
      content:
        "If you're already comfortable with basic Excel, it may take 2 to 3 months to become proficient in advanced features. Consistent practice and hands-on exercises are essential to gaining confidence with these advanced techniques.",
    },
    {
      title: "Will an Advanced Excel course help me with data analysis?",
      content:
        "Absolutely. With features like Power Pivot, Power Query, and advanced charting techniques, you’ll be able to analyze and visualize complex data more effectively. You'll learn to manipulate and summarize large datasets, perform statistical analysis, and create compelling dashboards.",
    },
    {
      title:
        "What job roles can I pursue after completing an Advanced Excel course?",
      content:
        "With an Advanced Excel certification, you can pursue roles such as Data Analyst, Business Analyst, Financial Analyst, Operations Manager, Project Manager, Marketing Analyst, or Supply Chain Analyst.",
    },
    {
      title:
        "Do I need prior Excel knowledge to take the Advanced Excel course?",
      content:
        "Yes, a basic understanding of Excel is highly recommended. If you're comfortable with functions like SUM, AVERAGE, basic charting, and data formatting, you’ll find the transition to advanced concepts smoother.",
    },
    {
      title:
        "What are PivotTables, and why are they important in Advanced Excel?",
      content:
        "PivotTables allow you to summarize, analyze, explore, and present large datasets quickly. They help create interactive reports that let users filter and view data in different ways, making them invaluable for reporting and decision-making.",
    },
    {
      title: "Is VBA programming covered in Advanced Excel?",
      content:
        "Yes, VBA (Visual Basic for Applications) is a key component. VBA allows you to automate repetitive tasks, create custom functions, and build interactive Excel applications, improving efficiency and productivity.",
    },
    {
      title: "What is Power Query, and how does it help in Excel?",
      content:
        "Power Query is a data connection and transformation tool. It allows users to pull in data from external sources and automate data import, cleaning, and transformation processes, making it ideal for handling complex data workflows.",
    },
    {
      title: "How does Power Pivot enhance my data analysis in Excel?",
      content:
        "Power Pivot lets you work with large datasets using data models and advanced calculations. It supports data relationships and DAX formulas, allowing you to analyze data across multiple sources more efficiently.",
    },
    {
      title: "Can Advanced Excel be used for financial modeling?",
      content:
        "Yes, it’s widely used in financial modeling. Skills like working with advanced formulas, dynamic models, dashboards, and automating tasks with VBA are essential for building accurate and efficient financial models.",
    },
    {
      title: "How does Excel help in project management?",
      content:
        "Excel is useful for managing budgets, tracking timelines, assigning tasks, and creating Gantt charts. Features like conditional formatting, formulas, and PivotTables assist in tracking progress and supporting data-driven decision-making.",
    },
    {
      title:
        "What types of data visualizations can I create with Advanced Excel?",
      content:
        "Advanced Excel supports charts like bar graphs, line charts, scatter plots, and dashboards. You can also create PivotCharts and interactive visualizations that update in real-time with your data.",
    },
    {
      title: "Can I automate reports with Advanced Excel?",
      content:
        "Yes, with tools like VBA, you can automate report generation, schedule tasks, create custom functions, and even email reports automatically, saving time on repetitive tasks.",
    },
    {
      title: "Is there a certification for Advanced Excel?",
      content:
        "Yes, certifications such as Microsoft Office Specialist (MOS) and those offered by institutes like Teks Academy can validate your Advanced Excel skills, adding credibility to your resume.",
    },
    {
      title: "What industries benefit most from Advanced Excel skills?",
      content:
        "Industries like finance, banking, accounting, marketing, sales, healthcare, and operations rely heavily on Excel for analysis, reporting, and decision-making based on data.",
    },
    {
      title: "How is Excel used in data-driven decision making?",
      content:
        "Excel allows users to analyze data, identify trends, and create reports that guide business decisions. Advanced tools help generate actionable insights quickly and efficiently.",
    },
    {
      title: "Will an Advanced Excel course help with job interviews?",
      content:
        "Yes, Excel skills are expected in many roles. Certification and hands-on expertise can help you stand out in interviews, especially for data-heavy positions.",
    },
    {
      title: "How can I stay updated on Excel’s latest features?",
      content:
        "You can follow Excel blogs, join communities, attend webinars, and explore Excel’s built-in 'What’s New' section to keep up with the latest updates and tools.",
    },
  ];
  const excelKeywords = [
    "advanced excel course in hyderabad",
    "best excel training institute in hyderabad",
    "advanced excel and mis course",
    "advanced excel course online with certificate",
    "Advanced Excel for data analysis",
    "Excel VBA and macros course",
    "Advanced Excel course for accountants",
    "Advanced Excel dashboard training",
    "Excel pivot tables training",
    "Excel VBA programming course",
    "Advanced Excel dashboard training",
  ];
  const courseData = {
    Rating: "4.8",
    Reviews: "9862 Reviews",
    coursename: "Advanced-Excel",
    Development_Course:
      "Advanced Excel Training Institute in Hyderabad",
    Course_list: [
      "Master Advanced Excel for Data Analysis & Reporting",

      "Learn Pivot Tables, Macros, VBA & Data Visualization",

      "Work with Power Query, Power Pivot & Dashboard Creation",

      "Automate Tasks & Improve Business Decision-Making",

      "Hands-on Training with Real-World Business Scenarios",

      "Get Certified & Boost Your Career in Data Management",
    ],
  };
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Advanced Excel Training Institute in Hyderabad",
  "description":
    "Master Excel with advanced training in Hyderabad covering formulas, functions, dashboards, pivot tables, and data analysis. Strengthen your Excel skills.",
  "url":
    "https://teksacademy.com/courses/best-advance-excel-course-training-institute",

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
    "ratingValue": "4.8",
    "reviewCount": "9862"
  },

  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Dagilla Dheeraj"
      },
      "reviewBody":
        "The Advanced Excel Course at Teks Academy covered Pivot Tables, Macros, VBA and Data Visualization using Excel, making me proficient in business analytics and automation.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      }
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Sikta Pattnaik"
      },
      "reviewBody":
        "Teks Academy's Excel Certification Training helped me master data analysis, Power Query and advanced formulas, preparing me for corporate and financial analytics roles.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      }
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Mirza Furqun Baig"
      },
      "reviewBody":
        "The Advanced Excel Course at Teks Academy provided data analysis, financial modelling, Excel automation, Power BI concepts and business intelligence tools, ensuring corporate career growth.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      }
    }
  ]
};


  // useEffect(() => {
  //     document.title = `${metadata?.title}`;

  //     let metaDescription = document.querySelector('meta[name="description"]');

  //     if (!metaDescription) {
  //       metaDescription = document.createElement('meta');
  //       metaDescription.name = 'description';
  //       document.head.appendChild(metaDescription);
  //     }
  //     metaDescription.content = metadata?.description;
  //   },[metadata?.title, metadata?.description])
  return (
    <>
        <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
      <div>
        <Coursepagebanner courseData={courseData} />
        <Partners />
      </div>
      <section className="section">
        <ul>
          {/* <li>
            <Partnershiptabs />
          </li>
          <li>
            {" "}
            <Tshirtsection />
          </li> */}

          <li>
            {/* paragraph 1 */}
            <div className="main_container mx-auto flex flex-col lg:flex-row items-center py-7 lg:py-10 p-1 lg:gap-4">
              {/* Left Side Content */}
              <div className="lg:w-full text-left ">
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Upgrade Your Skills with Advanced Excel Course! <br />
                </h2>
                <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Want to analyze data like a pro and boost your career? Learn
                  advanced Excel concepts such as PivotTables, Power Query, VBA,
                  Macros, and Data Visualization. These skills are in high
                  demand by top companies across industries. With the best
                  advanced Excel course training, you’ll gain hands-on
                  experience through real-world projects and expert-led
                  instruction. Whether you're in finance, HR, or business
                  analytics, this course will help you work smarter and stand
                  out in job interviews. Get certified, enhance your resume, and
                  step into high-paying roles with confidence.
                </div>

                <div className="w-full flex justify-start lg:pl-8 2xl:pl-0 ">
                  <Link
                    href={`/forms/request-call-back${
                      courseData === false
                        ? ""
                        : `?course=${encodeURIComponent(courseData.coursename)}`
                    }`}
                  >
                    <div className="lg:px-8 2xl:px-1 px-2 pt-3">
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
            <div className="main_container flex flex-col py-7 p-1 lg:py-10  lg:gap-4  mx-auto ">
              <div>
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Excel Smarter - Work Faster
                  <br></br>
                  Join Advanced Excel Course Training Institute!
                </h2>
              </div>
              <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Join the leading Advanced Excel Training Institute and become
                job-ready with powerful, in-demand Excel skills. Don’t just
                learn Excel - master it and stand out in the competitive world
                of data. Ready to level up your Excel skills? The Advanced Excel
                Course is perfect for you if you are aiming to shine in
                internships, and job interviews. Learn the latest tools,
                formulas, data analysis techniques, dashboards, and automation
                skills which are useful for you to get hired in top companies.
                From the top advanced excel institute you will gain practical
                training that helps you work faster and make smarter decisions
                using real-world data
              </div>
              <div className="w-full flex justify-start  pt-4">
                <Link
                  href={`/discover/contact-us?course=${encodeURIComponent(
                    courseData?.coursename || ""
                  )}`}
                >
                  <div className="lg:px-8 2xl:px-1 px-2">
                    <button
                      className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9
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
            {/* paragraph 3*/}
            <div className="main_container flex flex-col py-7  lg:py-10 p-1 lg:gap-4  mx-auto ">
              <div>
                <h3 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Get Certified with Advanced Excel Online Course!
                  <br />
                </h3>
              </div>
              <div className="text-left text-xl ">
                <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Join our Advanced Excel course at
                    Teks Academy which provides you the best online training along with
                  a certificate. This makes you take the first step toward a
                  successful career in data and analytics. In today’s digital
                  world, Excel is more than just spreadsheets, it’s a
                  career-boosting tool for you. Our online training is designed
                  to give you hands-on experience with real-world datasets,
                  covering PivotTables, Power Query, Macros, and more.
                  Certification from our course proves your practical expertise
                  and boosts your resume, giving you a competitive edge in job
                  interviews. Trained by industry experts, you will master
                  Excel’s advanced features and gain the confidence to handle
                  business data efficiently. Get skilled, get certified, and get
                  hired with our expert-led online Excel training.
                </div>
              </div>
              <div className="flex justify-start items-center  lg:pl-0 pt-4 xs:pl-2 md:pl-6 ">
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
            {" "}
            <Coursefee courseName={courseData.coursename} cardSection={false} />
          </li>
          <li>
            <Accordian data={advancedExcelFAQs} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-advance-excel-course-training-institute"
              terms={excelKeywords}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
