import Coursepagebanner from "../../components/Coursepagebanner";
import Partners from "@/app/components/Partners";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";
import Accordian from "@/app/components/Accordian";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Workingprofessinal from "@/app/components/Workingprofessional";
import Successstories from "@/app/components/Successstories";
import Tshirtsection from "@/app/components/Tshirtsection";
import Excel from "@/app/components/Excel";
import { title } from "process";
import Coursefee from "@/app/components/Coursefee";

import Head from "next/head";
import { TiStar } from "react-icons/ti";
import Link from "next/link";
const courseData = {
  Rating: "4.8",
  Reviews: "1062 Reviews",
  coursename: "Sap-MM",
  Development_Course:
    "SAP MM Training in Hyderabad – Material Management Course & Certification",
  Course_list: [
    "Learn procurement processes and material management ",
    "Understand SAP MM configurations with advanced modules",
    "Expertise purchase requisitions and vendor management",
    "Explore automatic account determination and procedures",
    "Work on real-time SAP MM case studies",
    "Prepare for SAP MM certification,land roles in global MNCs",
  ],
};
export const metadata = {
  title: "SAP MM Training in Hyderabad | Teks Academy",
  description:
    "Join Teks Academy for SAP MM Training in Hyderabad and gain practical skills through real-time projects, expert mentorship, certification, and placement assistance.",
};
const sapMmFaq = [
  {
    title: "What is SAP MM and why is it important for supply chain careers?",
    content:
      "SAP MM (Material Management) is a key ERP module that manages procurement, inventory, and material planning. Learning SAP MM equips professionals with the skills to handle purchasing, vendor coordination, and stock management, making it essential for supply chain and logistics careers.",
  },
  {
    title: "Do I need any supply chain knowledge to learn SAP MM?",
    content:
      "Basic knowledge of procurement or inventory processes is helpful but not mandatory. SAP MM courses usually start with fundamentals and gradually build expertise, making it easy for beginners from any background to learn.",
  },
  {
    title: "How long does it take to complete a SAP MM course in Hyderabad?",
    content:
      "A standard SAP MM course typically takes 2 to 4 months, depending on whether you choose weekday, weekend, or online batches. Hands-on projects and case studies may extend the duration slightly but help you gain practical, job-ready skills.",
  },
  {
    title: "What are the key skills required to excel in SAP MM?",
    content:
      "Core skills include procurement management, inventory control, analytical thinking, and familiarity with ERP systems. Proficiency in Excel reporting and understanding business processes further improve career prospects.",
  },
  {
    title: "What job roles can I apply for after completing SAP MM training?",
    content:
      "After completing SAP MM training, learners can apply for roles like SAP MM Consultant, Procurement Specialist, Inventory Analyst, Supply Chain Coordinator, and ERP Consultant. These positions are in high demand across industries.",
  },
  {
    title: "What is the average salary after completing SAP MM certification?",
    content:
      "Certified SAP MM professionals in India typically earn between ₹3.5 - 5 LPA at entry level. With experience in procurement, vendor management, and materials handling, salaries can increase significantly over time.",
  },
  {
    title: "Which SAP MM modules should I focus on for career growth?",
    content:
      "Focus on Procurement (MM-PUR), Inventory Management (MM-IM), and Material Valuation modules. These areas form the foundation of SAP MM and are crucial for mastering end-to-end supply chain processes.",
  },
  {
    title: "What are the latest trends in SAP MM currently?",
    content:
      "The latest SAP MM trends include SAP S/4HANA MM, AI-driven supply chain analytics, automated procurement workflows, and real-time inventory dashboards. These updates make professionals more competitive and industry-relevant.",
  },
  {
    title:
      "Can learning SAP MM build a stable career in supply chain management?",
    content:
      "Yes. SAP MM offers strong career stability and global opportunities in supply chain, procurement, and ERP consulting. It is one of the most in-demand skills for professionals aiming to grow in logistics and operations.",
  },
  {
    title: "What’s the future of SAP MM as a career in India?",
    content:
      "The future of SAP MM in India is highly promising as businesses increasingly automate procurement and inventory systems. Skilled SAP MM professionals will continue to be in demand across manufacturing, retail, logistics, and IT sectors.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "SAP MM Training in Hyderabad | Teks Academy",
  description:
    "Join Teks Academy for SAP MM Training in Hyderabad and gain practical skills through real-time projects, expert mentorship, certification, and placement assistance.",
  provider: {
    "@type": "Organization",
    name: "Teks Academy",
    url: "https://teksacademy.com/courses/best-sapmm-course-training-institute",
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
    reviewCount: "1062",
  },
  review: [
    {
      "@type": "Review",
      reviewBody:
        "Teks Academy's SAP MM Course Provided expert faculty and practical tools, helping me master procurement and inventory management skills essential for a succesful career in material management.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Kishori",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "The SAP MM Course at Teks Academy Covered everything from basics to advanced topics, preparing me thoroughly for industry challenges and certification exams.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Vedanth",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "Completing SAP MM at Teks Academy Opened up new career Opportunities for me, equipping me with the skills and confidence to excel in the ERP market.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Vishnu Pranay",
      },
    },
  ],
};

const sapMmMostSearched = [
  "Best SAP MM Course in Hyderabad",
  "Best SAP MM Course training in India",
  "SAP MM course with placements",
  "SAP MM training with real time projects",
  "Best training institute for SAP MM course",
  "SAP MM online course",
  "SAP MM training online",
  "SAP MM certification course",
  "SAP MM module course",
  "SAP Materials Management",
  "SAP MM module training",
];

export default function Sapmm() {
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
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </Head> 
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
                  SAP MM Course Overview
                </h2>
              </div>
              <div className="flex space-y-6">
                <div className="text-left text-xl ">
                  <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Looking for reliable SAP MM training in Hyderabad? Teks
                    Academy offers a focused, practical program centered on SAP
                    Material Management, helping you master procurement,
                    inventory, and supply chain processes that businesses rely
                    on daily. The course takes you through essential topics like
                    master data handling, purchasing cycles, inventory tracking,
                    and invoice processing. You'll see how SAP MM connects
                    seamlessly with other areas for better organizational
                    efficiency. Our training includes real-time projects and
                    live system practice to build hands-on confidence. Updated
                    regularly for current industry standards, including S/4HANA
                    features, it suits both newcomers and professionals aiming
                    to upskill. Available in classroom and online training
                    formats, the program fits busy schedules easily. Complete
                    this course to prepare effectively for SAP material
                    management certification and step into roles that make a
                    real impact on operations and cost management.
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
                <h3 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-center">
                  Why choose us
                </h3>
              </div>
              <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Teks Academy stands out as a trusted SAP training institute in
                Hyderabad for SAP MM classes that deliver real value. Our
                experienced trainers bring years of industry exposure, teaching
                concepts through practical examples rather than just theory.
                Small batch sizes ensure individual attention, with regular
                doubt-clearing and personalized support throughout. You'll get
                unlimited access for LMS Portal recording sessions. The
                curriculum is kept fresh with the latest updates, and we provide
                comprehensive materials plus guidance for success. Our strong
                placement assistance includes resume building, mock interviews,
                and direct recruiter connections. Students consistently
                highlight our supportive approach and career-focused training.
                Select Teks Academy that combines quality instruction,
                flexibility, and proven results.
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
            <Hiringcompanies courseData={courseData} />
          </li>
          <li>
            {/* paragraph 3 */}
            <div className="flex flex-col py-16 gap-4 main_container mx-auto ">
              <div>
                <h3 className="text-center text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium leading-tight">
                  Career Opportunities After SAP MM Certification
                </h3>
              </div>
              <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Completing SAP MM training Teks Academy opens doors to in-demand
                roles in procurement and materials management. Certified
                professionals often secure positions as SAP MM Consultants,
                Procurement Specialists, Inventory Analysts, or Supply Chain
                Coordinators. Hyderabad's growing IT and manufacturing landscape
                creates abundant local opportunities, with many roles also
                offering remote or global options. Freshers typically start with
                solid packages, while those with prior experience see faster
                advancement. Holding SAP material management certification
                demonstrates expertise in optimizing material flows and
                controlling costs—skills valued across industries. Graduates
                frequently progress to senior consultant or managerial
                positions. Our practical, project-based approach builds a
                portfolio that stands out to employers. The ongoing need for SAP
                MM expertise ensures stable, rewarding career paths. Enrol in
                our SAP MM course in Hyderabad to gain the knowledge and
                confidence needed for long-term success in this essential field.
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
            <Accordian data={sapMmFaq} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-sapmm-course-training-institute"
              terms={sapMmMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
