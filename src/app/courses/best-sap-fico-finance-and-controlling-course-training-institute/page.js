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
import Coursefee from "@/app/components/Coursefee";
import { TiStar } from "react-icons/ti";

import Head from "next/head";
import Link from "next/link";
export const metadata = {
  title: "SAP FICO Training in Hyderabad | Best Course & Certification",
  description:
    "Kickstart your career with SAP FICO Training in Hyderabad. Gain hands-on experience with real-time projects and get certified at top SAP FICO institutes",
};
export default function sap() {
  const sapMostSearched = [
    "best sap training institute",
    "sap course",
    "sap fico course",
    "sap fico course with placement",
    "sap software training",
    "sap training",
    "sap training and placement",
    "sap training in hyderabad",
    "sap training institute",
    "sap training institute near me",
    "sap training online",
  ];
  const courseData = {
    Rating: "4.7",
    Reviews: "2162 Reviews",
    coursename: "SAP-Fico-Course",
    Development_Course:
      "SAP FICO Training in Hyderabad – Best Course with Placement Support",
    Course_list: [
      "Master SAP Financial Accounting and Controlling",
      "Learn General Ledger, Accounts Payable & Receivable",
      "Work on Asset Accounting, Bank Accounting & Taxation",
      "Develop Expertise in Cost Center & Profitability Analysis",
      "Gain Real-World Exposure with End-to-End SAP Projects",
      "Secure High-Paying Jobs in Finance & ERP Consulting",
    ],
  };
  const sapFicoFaq = [
    {
      title: "What is SAP FICO and why is it important for finance careers?",
      content:
        "SAP FICO (Financial Accounting and Controlling) is a key ERP module used globally to manage and monitor financial transactions. Learning SAP FICO helps professionals handle accounting, reporting, and financial planning efficiently, making it one of the most valuable skills in finance and ERP careers.",
    },
    {
      title: "Do I need any finance knowledge to learn SAP FICO?",
      content:
        "Basic finance knowledge is helpful but not mandatory. Most SAP FICO courses start from foundational finance concepts and gradually build expertise in the FI (Financial Accounting) and CO (Controlling) modules, allowing learners from any background to progress confidently.",
    },
    {
      title:
        "How long does it take to complete a SAP FICO course in Hyderabad?",
      content:
        "A typical SAP FICO course in Hyderabad takes about 2 to 4 months, depending on the mode of training — weekday, weekend, or online. Hands-on projects may extend the duration slightly but help in gaining stronger practical skills.",
    },
    {
      title: "What are the key skills required to excel in SAP FICO?",
      content:
        "Essential skills include a strong grasp of accounting principles, analytical thinking, and familiarity with ERP systems. Proficiency in Excel, reporting, and business process understanding further enhances job opportunities in finance and SAP consulting.",
    },
    {
      title:
        "What job roles can I apply for after completing SAP FICO training?",
      content:
        "After completing SAP FICO training, learners can pursue roles such as SAP FICO Consultant, Financial Analyst, ERP Accountant, SAP Business Analyst, and Controlling Specialist. These positions are in demand across various industries.",
    },
    {
      title:
        "What is the average salary after completing SAP FICO certification?",
      content:
        "Certified SAP FICO professionals in India typically earn between ₹3.5 to ₹5 LPA at the entry level. With experience and specialization in FI/CO modules, salaries can rise significantly, especially in multinational organizations.",
    },
    {
      title: "Which SAP FICO modules should I focus on for career growth?",
      content:
        "Focus on both FI (Financial Accounting) and CO (Controlling) modules for a complete understanding of financial management. Additionally, learning reporting and SAP S/4HANA integration can give you an edge in modern ERP environments.",
    },
    {
      title: "What are the latest trends in SAP FICO currently?",
      content:
        "Current trends include the adoption of SAP S/4HANA FICO, AI-driven automation in reporting, and advanced analytics dashboards. Learning these modern tools ensures you stay relevant and future-ready in the evolving finance and ERP industry.",
    },
    {
      title: "What is the difference between FI and CO modules in SAP FICO?",
      content:
        "FI (Financial Accounting) focuses on external reporting, ledgers, and accounts, while CO (Controlling) deals with internal cost management and performance tracking. Together, they provide complete financial visibility for business decision-making.",
    },
    {
      title: "Can learning SAP FICO build a stable career in finance?",
      content:
        "Yes. SAP FICO is one of the most stable and rewarding career paths in finance and ERP systems. It opens opportunities in financial accounting, cost control, and consulting, helping professionals build long-term careers in both corporate and technology-driven roles.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "SAP FICO Training in Hyderabad | Best Course & Certification",
    description:
      "Kickstart your career with SAP FICO Training in Hyderabad. Gain hands-on experience with real-time projects and get certified at top SAP FICO institutes.",
    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com/courses/best-sap-fico-finance-and-controlling-course-training-institute",
      logo: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.webp",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "5th Floor, Amsri Faust Building, Sarojini Devi Rd, Opposite Pista House",
        addressLocality: "Secunderabad",
        addressRegion: "Telangana",
        postalCode: "500025",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "1800-120-4748",
        contactType: "customer service",
      },
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["Offline", "Online"],
      location: {
        "@type": "Place",
        name: "Teks Academy - Multiple Branches",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad, Vizag, Bangalore",
          addressRegion: "Telangana, Andhra Pradesh, Karnataka",
          addressCountry: "IN",
        },
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "2162",
    },
    review: [
      {
        "@type": "Review",
        reviewBody: "Best SAP FICO Training in Hyderabad",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Sudhakar Varaganti",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "Teks Academy's SAP FICO Certification Training covered Accounts Payable, Accounts Receivable, Asset Accounting, and Profit Center Accounting, ensuring a strong foundation in SAP ERP Finance.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "R. Srikanth Reddy",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "Teks Academy's SAP FICO Training in Hyderabad covered SAP Financial Accounting, Controlling, and Taxation with real-world projects and hands-on practice, ensuring expertise in SAP ERP finance and career success.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Bolledula Lavanya",
        },
      },
    ],
  };

  //  useEffect(() => {
  //       document.title = `${metadata?.title}`;

  //       let metaDescription = document.querySelector('meta[name="description"]');

  //       if (!metaDescription) {
  //         metaDescription = document.createElement('meta');
  //         metaDescription.name = 'description';
  //         document.head.appendChild(metaDescription);
  //       }
  //       metaDescription.content = metadata?.description;
  //     },[metadata?.title, metadata?.description])
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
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
            <Tshirtsection />
          </li> */}
          <li>
            <div className="flex flex-col py-7 p-2 main_container mx-auto ">
              <div className="flex justify-start lg:justify-center">
                <h2 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
                  SAP FICO Course Overview
                </h2>
              </div>
              <div className="flex space-y-6">
                <div className="text-left text-xl ">
                  <div className="text-justify   xs:p-2 3xl:leading-9 md:justify-start font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    The SAP FICO training in Hyderabad is designed to build
                    strong functional expertise in SAP Finance and Controlling,
                    aligned with real business accounting and reporting
                    processes. The course covers financial accounting, cost
                    management, asset accounting, and internal controls used by
                    organizations across industries. As a trusted <span className="text-blue-600 font-normal"><Link href={"https://teksacademy.com/blogs/sap-fico-career-roadmap-for-non-it-beginners"}>SAP training </Link></span>
                    institute in Hyderabad, the focus is on practical learning
                    rather than theory alone. Learners gain exposure to
                    real-world business scenarios that demonstrate how SAP FICO
                    is implemented within corporate environments. The curriculum
                    is suitable for commerce graduates, finance professionals,
                    and working executives seeking to upgrade their skills in
                    enterprise finance systems. SAP remains a core ERP solution
                    for global companies, and professionals with SAP FICO
                    knowledge continue to be in consistent demand. This course
                    prepares learners to manage financial operations confidently
                    while building a strong foundation for certification and
                    long-term career growth.
                  </div>

                  <div className="w-full flex justify-start mt-3 lg:pl-2 2xl:pl-0">
                    <Link
                      href={`/forms/request-call-back${courseData === false
                          ? ""
                          : `?course=${encodeURIComponent(
                            courseData.coursename
                          )}`
                        }`}
                    >
                      <div className="lg:px-8 2xl:px-1 px-2">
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
            </div>
          </li>
          <li>
            <Excel />
          </li>
          <li>
            <Nutshell courseData={courseData} />
          </li>
          <li>
            <div className="flex flex-col py-7 p-2 main_container mx-auto ">
              <div className="flex justify-start lg:justify-center">
                <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
                  Why Choose Us as the Best SAP FICO Institute ?
                </h3>
              </div>
              <div className="flex space-y-6">
                <div className="text-left text-xl">
                  <div className="text-justify   xs:p-2 3xl:leading-9 md:justify-start font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    This program is recognized for its strong emphasis on trainer expertise, hands-on learning, and career-oriented outcomes. Training is delivered by certified SAP professionals with real-time implementation and support experience, ensuring learners gain industry-relevant knowledge rather than theoretical understanding alone.
                    The learning approach includes guided lab sessions, structured exercises, and real-world use cases that help learners understand how SAP FICO functions in live business environments. This practical exposure positions the institute among the best SAP training institutes in Hyderabad for individuals seeking job-ready skills.

                    In addition to technical training, learners receive placement assistance through resume guidance and interview preparation. Flexible batch schedules and regularly updated course content further enhance the learning experience, supporting long-term career success in SAP finance roles.

                  </div>
                  {/* <span className="flex flex-row mt-4 items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    General Ledger Accounting
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Accounts Payable and Accounts Receivable
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Asset Accounting and Bank Accounting{" "}
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Cost Center and Profit Center Accounting
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Internal Orders and Product Costing
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    SAP S/4HANA Financials
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Integration with Other SAP Modules{" "}
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Real-time Project Implementation
                  </span>
                  <div className="text-justify mt-4  xs:pl-4 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Along with these, you will gain expertise in SAP FICO
                    through practical assignments, live projects, and expert
                    mentorship.
                  </div> */}
                </div>
              </div>
              <div className="w-full flex justify-start mt-3 lg:pl-2 2xl:pl-0">
                <Link
                  href={`/discover/contact-us?course=${encodeURIComponent(
                    courseData?.coursename || ""
                  )}`}
                >
                  <div className="lg:px-8 2xl:px-1 px-2">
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
            <Hiringcompanies courseData={courseData} />
          </li>
          <li>
            <div className="flex flex-col py-7 p-2 main_container mx-auto">
              <div className="flex justify-start lg:justify-center">

                <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
                  SAP FICO Course Benefits
                </h3>
              </div>
              <div className="flex space-y-6">
                <div className="text-left text-xl">
                  <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    The SAP FICO program offers clear, career-focused benefits for learners in Hyderabad’s growing enterprise ecosystem. Participants develop practical skills in financial reporting, cost control, profitability analysis, and compliance using SAP systems applied in real organizational settings.
                    This training supports career paths such as SAP FICO Consultant, SAP Functional Analyst, and Finance Systems Analyst across IT, manufacturing, and consulting sectors. With Hyderabad being a major enterprise and technology hub, professionals trained in SAP finance modules continue to experience strong hiring demand.
                    Learners also gain hands-on project experience that builds confidence beyond certification. The course provides clarity on SAP FICO certification paths, learning timelines, and role expectations, helping candidates make informed career decisions and achieve sustainable professional growth.

                  </div>

                </div>
              </div>
              <div className="mt-3 w-full flex justify-left xs:pl-2 md:pl-6 lg:pl-0">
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
            <Accordian data={sapFicoFaq} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-sap-fico-finance-and-controlling-course-training-institute"
              terms={sapMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
