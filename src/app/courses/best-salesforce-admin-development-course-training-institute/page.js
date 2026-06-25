import Accordian from "@/app/components/Accordian";
import Coursepagebanner from "@/app/components/Coursepagebanner";
import Excel from "@/app/components/Excel";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";
import Partners from "@/app/components/Partners";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Workingprofessinal from "@/app/components/Workingprofessional";
import Successstories from "@/app/components/Successstories";
import Tshirtsection from "@/app/components/Tshirtsection";
import Coursefee from "@/app/components/Coursefee";

import Head from "next/head";
import { TiStar } from "react-icons/ti";
import Link from "next/link";
export const metadata = {
  title: "Salesforce Training in Hyderabad | Job-Ready Certification",
  description:
    "Join our Salesforce training in Hyderabad with certified mentors, real-time projects, and placement support. Build job-ready skills with our Salesforce course.",
};
export default function SalesForce() {
  const saleforceMostSearched = [
    "salesforce administrator certification",
    "salesforce course",
    "salesforce training",
    "salesforce training in hyderabad",
    "salesforce developer course",
    "salesforce developer training",
    "salesforce training in hyderabad",
    "salesforce developer classes",
    "salesforce training in hyderabad",
    "customer relationship management course",
    "customer relationship course",
    "crm course",
    "salesforce course online",
    "salesforce course in hyderabad",
    "sales force crm training",
    "salesforce certification course",
    "salesforce online training",
    "saleforce course online training",
    "best salesforce training institute in hyderabad",
    "salesforce crm training",
  ];
  const courseData = {
    Rating: "4.8",
    Reviews: "1462 Reviews",
    coursename: "Sales-Force-Course",
    Development_Course: "Salesforce Training in Hyderabad – Job-Ready Certification Course",
    Course_list: [
      "Comprehensive Salesforce Training with Hands-on Labs",
      "Learn CRM, Sales, Service & Marketing Cloud Fundamentals",
      "Work with Apex, Lightning & Visualforce for Custom Development",
      "Master Automation, Data Management & Security in Salesforce",
      "Gain Expertise in Reports, Dashboards & Workflows",
      "Get Salesforce Certification & Start a High-Paying Career",
    ],
  };
  const salesforceFAQs = [
    {
      title: "What is Salesforce and why is it important for businesses?",
      content:
        "Salesforce is one of the world’s leading Customer Relationship Management (CRM) platforms, designed to help businesses manage relationships, automate processes, and streamline customer interactions. It offers cloud-based solutions for sales, service, marketing, analytics, and more. As companies grow, managing client data and maintaining customer satisfaction becomes challenging — Salesforce makes this easier by offering scalable, intelligent solutions that ensure every customer interaction is efficient and personal.",
    },
    {
      title: "Who should take a Salesforce course?",
      content:
        "Salesforce courses are ideal for a wide range of people — whether you're a fresh graduate looking to enter the tech world, a sales professional hoping to automate tasks, a marketer aiming to manage campaigns smarter, or an administrator handling large datasets. Even those with non-technical backgrounds can learn Salesforce, as the platform offers both “clicks” (configuration) and “code” (customization) paths, making it versatile for all kinds of learners.",
    },
    {
      title: "What roles can I apply for after learning Salesforce?",
      content:
        "Completing a Salesforce course opens doors to various roles such as Salesforce Administrator, Salesforce Developer, Salesforce Consultant, CRM Analyst, Marketing Cloud Specialist, and Service Cloud Consultant. These roles are in demand globally as businesses of all sizes implement Salesforce to manage their operations.",
    },
    {
      title: "What will I learn in a Salesforce course?",
      content:
        "A good Salesforce course covers key areas such as cloud fundamentals, Salesforce Lightning, Sales Cloud, Service Cloud, Marketing Cloud, custom app development, and Apex programming. You’ll also learn to configure workflows, create reports and dashboards, handle automation, and prepare for Salesforce certifications like Administrator (ADM-201) or Developer (PD1).",
    },
    {
      title: "Do I need prior coding knowledge to learn Salesforce?",
      content:
        "Not at all! Salesforce offers two main learning paths: Administration and Development. The Administration path focuses on point-and-click tools for configuring apps without code, while the Development path dives deeper into Apex (Salesforce’s programming language) and Visualforce for customization. Beginners usually start with the Administrator track and later explore coding as needed.",
    },
    {
      title: "Is Salesforce in demand in the job market?",
      content:
        "Yes, Salesforce is highly in demand. Thousands of companies worldwide use Salesforce to streamline sales, customer support, and marketing operations. As more businesses migrate to cloud platforms, certified Salesforce professionals are seeing strong job prospects and attractive salaries.",
    },
    {
      title: "How long does it take to learn Salesforce?",
      content:
        "It typically takes around 2 to 3 months to complete a basic Salesforce Administrator course, including hands-on practice. If you’re aiming to specialize as a Salesforce Developer, you might need an additional 2-3 months to become comfortable with Apex and Lightning Web Components. Regular practice on Salesforce’s free platform — Salesforce Trailhead — can help speed up your learning.",
    },
    {
      title: "What is Salesforce Trailhead and why is it useful?",
      content:
        "Salesforce Trailhead is an interactive learning platform where users can learn Salesforce by completing hands-on projects and challenges. It’s free and widely used by both beginners and experienced professionals to upgrade their skills, prepare for certification exams, and stay updated with the latest Salesforce features.",
    },
    {
      title: "Can I get certified after completing a Salesforce course?",
      content:
        "Yes, most professional Salesforce courses prepare you for globally recognized certifications, like Salesforce Certified Administrator, Salesforce Platform Developer I, or Salesforce Sales Cloud Consultant. These certifications validate your knowledge and significantly enhance your job opportunities.",
    },
    {
      title: "How does Salesforce improve business operations?",
      content:
        "Salesforce centralizes customer information, automates repetitive tasks, and helps businesses track leads, opportunities, and customer service cases in real-time. It enables better collaboration between sales, marketing, and support teams, ensuring customers have a seamless experience at every touchpoint.",
    },
    {
      title: "Is Salesforce suitable only for large enterprises?",
      content:
        "Not at all. While Salesforce is a favorite among Fortune 500 companies, it’s also used by small and medium-sized businesses. Salesforce offers scalable solutions that can fit startups as well as multinational corporations, which makes learning the platform a valuable career asset no matter the company size.",
    },
    {
      title:
        "What’s the difference between Salesforce Classic and Salesforce Lightning?",
      content:
        "Salesforce Classic is the older version of the platform, offering basic CRM functionality. Salesforce Lightning is its modern upgrade, designed with a more intuitive interface, faster performance, and advanced features like Lightning App Builder, improved dashboards, and better mobile support. Most companies are now transitioning to Lightning, so courses typically focus on that.",
    },
    {
      title: "How do Salesforce certifications impact my career?",
      content:
        "Certifications make your resume stand out to recruiters and validate your technical or administrative skills. Whether you're applying for your first role or looking for a promotion, being Salesforce-certified often results in higher salaries and faster career growth, especially when combined with hands-on project experience.",
    },
    {
      title: "Are Salesforce skills transferable to other industries?",
      content:
        "Yes, Salesforce is used across many industries, including healthcare, finance, retail, real estate, and manufacturing. Whether you’re analyzing customer behavior in e-commerce or managing service tickets in a call center, Salesforce equips you with transferable skills applicable to almost any sector.",
    },
    {
      title: "Will I get practical experience in a Salesforce course?",
      content:
        "Yes! The best Salesforce courses include real-world projects, where you'll simulate tasks like creating custom apps, automating workflows, and generating reports. This hands-on learning prepares you to confidently tackle similar challenges in a professional setting.",
    },
    {
      title: "How does Salesforce integrate with other business tools?",
      content:
        "Salesforce is designed to integrate seamlessly with various third-party tools like Gmail, Outlook, Slack, SAP, HubSpot, Marketo, and more. Learning about Salesforce integrations ensures you can help businesses automate data sharing and improve collaboration across platforms.",
    },
    {
      title: "Can non-technical people build apps on Salesforce?",
      content:
        "Absolutely! One of Salesforce's greatest strengths is its “low-code” approach. Using tools like Lightning App Builder and Process Builder, you can create fully functional apps without writing a single line of code. As your needs evolve, developers can extend these apps using code.",
    },
    {
      title: "Is Salesforce limited to CRM, or does it offer more?",
      content:
        "While Salesforce started as a CRM platform, it has grown into a complete ecosystem offering solutions for marketing automation, e-commerce, customer support, analytics, and app development. Knowing Salesforce gives you exposure to a broad range of business functions.",
    },
    {
      title: "Is knowledge of cloud computing important for Salesforce?",
      content:
        "A basic understanding of cloud computing is helpful but not mandatory. Salesforce is a cloud-based platform, so familiarity with concepts like SaaS (Software as a Service), data storage, and online collaboration will make your learning curve smoother, especially for advanced modules.",
    },
    {
      title:
        "How do I stay updated with new Salesforce features after training?",
      content:
        "Salesforce releases updates three times a year, and Trailhead offers new modules for each release. Joining Salesforce communities, attending webinars, and following the official release notes will help you stay on top of the latest improvements and keep your skills sharp.",
    },
  ];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Salesforce Training in Hyderabad – Job-Ready Certification Course",
  description:
    "Join our Salesforce training in Hyderabad with certified mentors, real-time projects, and placement support. Build job-ready skills with our Salesforce course.",
  url: "https://teksacademy.com/courses/best-salesforce-admin-development-course-training-institute",

  provider: {
    "@type": "Organization",
    name: "Teks Academy",
    url: "https://teksacademy.com",
    logo:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.webp",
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
    reviewCount: "1462",
  },

  review: [
    {
      "@type": "Review",
      reviewBody:
        "Teks Academy's Salesforce Training in Hyderabad provided hands-on learning in Salesforce admin, development, and Lightning. The real-world projects and expert mentorship prepared me for Salesforce certification.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Mounika Todheti",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "The Salesforce Developer course covered Apex Programming, Visualforce, and integration with REST APIs, ensuring my career readiness in the CRM domain.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Karra Akash",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "Salesforce Certification training at Teks Academy provided practical exposure in Salesforce admin, Lightning, and Apex Development, covering workflow automation and CRM solutions, ensuring industry-ready expertise in cloud-based applications.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Ch Sai Srikanth",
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
            <Tshirtsection />
          </li> */}
          <li>
            <div className="flex flex-col py-7 p-2 main_container mx-auto ">
              <div>
                <h2 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left lg:text-center">
                  Lead the Future of Cloud Technology with Salesforce Training!
                </h2>
              </div>
              <div className="flex space-y-6">
                <div className="text-left text-xl ">
                  <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Salesforce is now the No 1 Course in the world, with respect
                    to CRM platforms and businesses that are employing
                    professionals for their digital transformation. The 
                   <span className="text-blue-600 font-normal"><Link href={"https://teksacademy.com/blogs/what-is-salesforce-beginners-guide"}> Salesforce  </Link></span>course in Hyderabad will impart your learning on
                    real-time practice in Salesforce Administration, Ape x
                    Programming, LWC, and API Integration. By virtue of
                    real-time projects, expert-led training, and 100% placement
                    assistance, you will learn to take up roles such as
                    Salesforce Developer, Admin, or Consultant with the most
                    reputed companies. Join the best Salesforce training
                    institute, so that you can grab the right opportunity to
                    begin a future-proof career.
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-start  mt-3 lg:pl-8 2xl:pl-0">
                <Link
                  href={`/forms/request-call-back${
                    courseData === false
                      ? ""
                      : `?course=${encodeURIComponent(courseData.coursename)}`
                  }`}
                >
                  <div className="lg:px-8 2xl:px-1 ">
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
            <div className="flex flex-col py-7 p-2  main_container mx-auto">
              <div>
                <h2 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-start lg:text-center">
                  Salesforce Developer Course <br></br> A Key to Start a Great
                  Career!
                </h2>
              </div>
              <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                With companies investing heavily in cloud technology, the demand
                for Salesforce Developers is at an all-time high. Our Salesforce
                developer course is designed to make you job-ready with
                real-world case studies, live projects, and expert mentorship.
              </div>

              <div className="text-left lg:text-xl  xs:pl-4 3xl:leading-9 font-medium sm:px-4 md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                What Will You Learn?
              </div>
              <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md  text-[#FE543D] mr-2  " />
                Salesforce Admin and Development from scratch
              </span>
              <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Apex, Visualforce, and Lightning Web Components (LWC)
              </span>
              <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                API Integration and Cloud Deployment
              </span>
              <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Mock interviews and 100% job placement assistance
              </span>

              <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Take the next step in your career by enrolling in the best
                Salesforce developer training in Hyderabad and gain limitless
                opportunities in the IT world.
              </div>
              <div className="w-full flex justify-start  mt-7 lg:pl-8 2xl:pl-0">
                <Link
                  href={`/discover/contact-us?course=${encodeURIComponent(
                    courseData?.coursename || ""
                  )}`}
                >
                  <div className="lg:px-8 2xl:px-1 ">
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
            <div className="flex flex-col py-7 p-2 main_container mx-auto">
              <div>
                <h2 className="text-left lg:text-center text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium leading-tight">
                  Get Trained in Salesforce and Placed in Top MNCs!
                </h2>
              </div>
              <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Salesforce has always been in demand, and today, it's even more
                because top companies are hiring, such as Salesforce, Amazon, ,
                and Deloitte. Then, the Salesforce developer training is
                industry-ready with live projects, expert mentorship, and
                certification preparation.
              </div>

              <div className="text-left lg:text-xl xs:pl-4 3xl:leading-9 font-medium sm:px-4 md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Why choose us?
              </div>
              <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md  text-[#FE543D] mr-2  " />
                Learn Salesforce Development, Apex, Visualforce, and SOQL
              </span>
              <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Get trained by certified professionals with 10+ years of
                experience
              </span>
              <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                Work on real-world projects and gain hands-on expertise
              </span>
              <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                <TiStar className="text-md text-[#FE543D] mr-2" />
                100% placement support to land your dream job
              </span>

              <div className="text-justify   xs:p-2 3xl:leading-9 md:justify-start font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Enroll in the best Salesforce training in Hyderabad today and
                launch your successful IT career.
              </div>
              <div className="mt-8 mb-5 flex justify-start text-center  md:pl-6 lg:pl-0">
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
            <Accordian data={salesforceFAQs} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-salesforce-admin-development-course-training-institute"
              terms={saleforceMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
