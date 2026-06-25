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
import Head from "next/head";
import Coursefee from "@/app/components/Coursefee";

const ds1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/ds1.webp";
const ds2 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/ds2.webp";
const ds3 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/ds3.webp";
import Image from "next/image";
import Link from "next/link";
import { TiStar } from "react-icons/ti";

export const metadata = {
  title: "Data Science Course in Hyderabad | Online & Classroom",
  description:
    "Become job-ready with Hyderabad’s best Data Science course. Learn ML, AI, Python, and analytics through live projects. Online and classroom training available.",
};
export default function DataScience() {
  const datascienceMostSearched = [
    "Data science course in hyderabad",
    "Best online data science course",
    "Best data science institute in hyderabad",
    "Data science course online with placement",
    "Best data science institute in hyderabad",
    "Data science course online with placement",
    "Best data science course",
    "Data science course",
    "learn data science online",
    "Data science course with placement",
    "Data scientist certification course",
    "Best data scientist course online",
    "Data science program",
    "Data science and machine learning course",
    "Data science course training in hitec city",
    "Data science course training in hitec city",
    "Data science certification course",
    "artificial intelligence and data science course",
    "data science course for beginners",
    "learn data science online",
  ];
  const courseData = {
    Rating: "5.0",
    Reviews: "1634 Reviews",
    coursename: "Data-Science",
    Development_Course:
      "Data Science Course in Hyderabad – Online & Classroom Training",
    Course_list: [
      "Learn Python, R, SQL, and core data science concepts",
      "Become expert in machine learning, AI, and predictive analytics",
      "Work with Pandas, NumPy, and data visualization tools",
      "Explore big data technologies like Hadoop, Spark and more",
      "Gain expertise in deep learning, TensorFlow, and NLP",
      "Build industry-level projects with real datasets",
    ],
  };
  const dataScienceFaq = [
    {
      title: "Why is the Data Science course in such high demand?",
      content:
        "Data Science courses in Hyderabad are in high demand because businesses rely on data for decision-making and AI-driven solutions. It combines analytics, statistics, and coding to help organizations predict trends, improve performance, and gain valuable insights for better business outcomes.",
    },
    {
      title: "Which is the best institute to learn the Data Science course",
      content:
        "Teks Academy is one of the best data science institutes in Hyderabad, with placement, offering hands-on learning through live projects, expert mentorship, and AI-integrated tools. The course focuses on practical applications of data analysis, machine learning, and visualization to prepare students for real-world roles. It also provides certification and strong placement support for career growth.",
    },
    {
      title: "Can beginners learn Data Science without coding knowledge?",
      content:
        "Yes, beginners can start a data science course without coding knowledge by using no-code tools for data analysis and visualization. Initially, they can focus on learning statistics, data cleaning, and interpretation. However, to advance their career and handle complex projects, learning a programming language like Python is highly recommended.",
    },
    {
      title: "What are the career opportunities after learning Data Science?",
      content:
        "Completing Data Science training in Hyderabad with placement opens doors to roles like Data Analyst, Data Engineer, Machine Learning Engineer, and Business Analyst. The demand for skilled professionals remains high across AI and analytics-driven industries, making it one of the most rewarding career paths in tech.",
    },
    {
      title: "How much is the fee for a Data Science course in Hyderabad?",
      content:
        "Data Science course fees in Hyderabad vary depending on the institute, duration, and learning mode. On average, certification programs cost between ₹35,000 and ₹60,000. Teks Academy is one of the best institutes offering Data Science training at an affordable fee with placement support. You can contact them directly for course details and guidance.",
    },
    {
      title: "What is the average salary for a Data Scientist in India?",
      content:
        "After completing Data Science training in Hyderabad, freshers can earn an average salary of ₹4–6 LPA, depending on their skills and project experience. Across India, Data Scientists with advanced certifications and hands-on expertise earn between ₹10–20 LPA, making it one of the most rewarding and high-growth careers in tech.",
    },
    {
      title: "What skills are required to become a Data Scientist?",
      content:
        "To become a successful Data Scientist, students should master Python, R, statistics, data visualization, and machine learning. Joining the best Data Science institute in Hyderabad provides practical exposure through real-time projects, helping learners build industry-ready skills essential for AI-driven analytics and career growth in today’s competitive tech world.",
    },
    {
      title: "How can I learn Data Science step by step as a beginner?",
      content:
        "To learn Data Science step by step, start with Python programming and statistics, then move on to data analysis, visualization tools, and machine learning. Finally, gain real-world experience through projects and AI integration. Institutes like Teks Academy guide students through every stage — from basics to advanced — ensuring they become industry-ready professionals.",
    },
    {
      title: "Will I learn AI and Machine Learning in a Data Science course?",
      content:
        "Yes, a data science course in Hyderabad typically covers the fundamentals of AI and Machine Learning. Students learn supervised and unsupervised learning, predictive modeling, and algorithm implementation. To improve your skills and gain practical exposure, Teksacademy provides strong support, helping learners excel in analytics-driven roles and real-world data science projects.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Data Science Course in Hyderabad – Online & Classroom Training",
    description:
      "Become job-ready with Hyderabad’s best Data Science course. Learn ML, AI, Python, and analytics through live projects. Online and classroom training available.",
    url: "https://teksacademy.com/courses/best-data-science-course-training-institute",

    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com/courses/best-data-science-course-training-institute",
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
      ratingValue: "5.0",
      reviewCount: "1634",
    },

    review: [
      {
        "@type": "Review",
        reviewBody:
          "Teks Academy is the perfect place to master Data Science with confidence. Our sir Abdual Hameed is an exceptional mentor whose clear explanations and practical approach make learning engaging and effective. The course includes hands-on projects and real-world problem-solving, making us job-ready.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Vallapu Shireesha",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "I completed the Data Science course at Teks Academy and had a great experience. The trainers explained concepts clearly with practical examples. I gained good knowledge in Python, SQL, and Data Science.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Abhiram Sanku",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "I joined the Data Science course at Teks Academy. The institute environment is very good, and trainers are friendly. Special thanks to mentor Abdual Hameed sir for excellent teaching and support.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Vaishu Goud",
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
            {/* paragraph 1 */}
           <div className="flex flex-col py-6 gap-4 mx-auto main_container">
  <div className="flex flex-col gap-y-4">
    <div className="grid grid-cols-1 lg:grid-cols-[65%_35%]">

      {/* LEFT CONTENT */}
      <div className="px-2 text-justify font-light sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">
        <h2 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
          Data Science Course Overview
        </h2>

        <div className="text-justify xs:p-1 3xl:leading-9 font-light sm:px-1 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
          The Data Science Course in Hyderabad at Teks Academy is designed
          for learners who want to build real, job-ready skills through a
          structured curriculum, hands-on practice, and expert guidance.
          This program covers Python, SQL,{" "}
          <span className="text-blue-600 font-normal">
            <Link href="https://teksacademy.com/blogs/the-crucial-role-of-machine-learning-in-data-science">
              Machine Learning
            </Link>
          </span>
          , Statistics, Data Visualization, Deep Learning, and real-time
          project implementation. Whether you prefer classroom or online
          learning, our Data Science Training Hyderabad provides a flexible
          and industry-focused learning experience. You will work on case
          studies, business datasets, and end-to-end data science workflows
          to ensure you gain practical exposure that companies expect.
          The course also includes interview preparation, resume building,
          and placement assistance to help you start your career with
          confidence. If you are looking for a comprehensive data science
          course with placement, this program is built to help you
          transition into data roles effectively.
        </div>

        {/* BUTTON */}
        <div className="w-full flex justify-center xs:justify-start lg:pl-1 2xl:pl-0">
          <Link
            href={`/forms/request-call-back${
              courseData === false
                ? ""
                : `?course=${encodeURIComponent(courseData.coursename)}`
            }`}
          >
            <div className="lg:px-2 2xl:px-1 mt-8 mb-5 text-start">
              <button
                className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]
                2xl:h-9 2xl:w-[12rem] 2xl:text-[1rem]
                lg:w-[11rem] xl:w-[11rem]
                3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                rounded-lg flex justify-center items-center font-normal"
              >
                Request Call Back
              </button>
            </div>
          </Link>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="flex justify-center">
        <Image
          src={ds1}
          width={400}
          height={100}
          className="w-full max-w-sm h-auto p-3"
          alt="Data Science Training image"
        />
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
            {/* paragraph 2 */}
           <div className="flex flex-col py-6 gap-4 mx-auto main_container">
  <div className="flex flex-col gap-y-4">
    <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-4">

      {/* LEFT CONTENT */}
      <div className="px-2 text-justify font-light sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">
        <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
          Why Choose Teks Academy for Best data science institute in hyderabad
        </h3>

        <div className="text-justify xs:p-1 3xl:leading-9 font-light sm:px-1 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
          Choosing the right institute directly impacts your career outcomes.
          Teks Academy stands out by offering a curriculum aligned with current
          industry needs, expert trainers with real project experience, and a
          structured learning path designed for beginners and professionals.
          Our Data Science Online Course Hyderabad option gives additional
          flexibility for working professionals and learners across locations.
        </div>

        <div className="text-justify xs:p-1 mt-4 3xl:leading-9 font-light sm:px-1 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
          We combine classroom learning, live projects, and mentorship to ensure
          students understand concepts clearly, build confidence, and develop
          strong analytical thinking. With personalized support and
          placement-focused training, our program helps you enter the job market
          with a competitive edge.
        </div>

        {/* BUTTON */}
        <div className="w-full flex justify-center xs:justify-start lg:pl-1 2xl:pl-0">
          <Link
            href={`/discover/contact-us?course=${encodeURIComponent(
              courseData?.coursename || ""
            )}`}
          >
            <div className="lg:px-2 2xl:px-1 mt-8 mb-5 text-start">
              <button
                className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]
                2xl:h-9 2xl:w-[12rem] 2xl:text-[1rem]
                lg:w-[11rem] xl:w-[11rem]
                3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                rounded-lg flex justify-center items-center font-normal"
              >
                Contact Us
              </button>
            </div>
          </Link>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="flex justify-center">
        <Image
          src={ds2}
          width={400}
          height={100}
          className="w-full max-w-sm h-auto p-3"
          alt="Data Science Training image"
        />
      </div>

    </div>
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
            {/* paragraph 3*/}
            <div className="main_container mx-auto py-6 flex flex-col lg:flex-row lg:gap-10 items-center">
              {/* Left Side Content */}
              <div className="lg:w-full">
                <h3 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight md:pl-6 xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium lg:text-start  xs:text-left xs:pl-4 lg:pl-0">
                  Key Benefits of Our Data Science Training in Hyderabad
                </h3>

                <div className="text-justify  xs:p-3 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Choosing our Data Science Course in Hyderabad gives you a
                  career-focused, practical learning experience built for strong
                  job outcomes. You will gain real-time project skills, industry
                  tools, and end-to-end career support designed for both
                  beginners and professionals.
                </div>
                <div className="text-left lg:text-xl  xs:pl-4 lg:pl-0 3xl:leading-9 font-medium  md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Our Course Highlights:
                </div>
                <div className="py-3 ">
                  <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal  md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Industry-aligned curriculum covering Python, SQL, ML, AI,
                    and Data Visualization
                  </span>
                  <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal  md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Hands-on training with real datasets and end-to-end capstone projects
                  </span>
                  <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal  md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                  Flexible online and classroom learning modes
                  </span>
                  <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal  md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                  Daily doubt-clearing support and mentor assistance
                  </span>
                  <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal  md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Resume building, mock interviews, and placement guidance
                  </span>
                  <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal  md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[rgb(254,84,61)] mr-2" />
                    Access to recorded sessions for lifetime revision
                  </span>
                </div>
                <div className="w-full flex justify-center mt-8 xs:justify-start  2xl:pl-0">
                  <Link
                    href={`/forms/syllabus?course=${encodeURIComponent(
                      courseData.coursename || ""
                    )}`}
                  >
                    <div className=" 2xl:px-1 md:pl-6 lg:pl-0  sm:pl-4 xs:pl-4 mb-5 text-start">
                      <button
                        className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9
                      2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                  rounded-lg flex justify-center items-center font-normal"
                      >
                        Download&nbsp;Syllabus
                      </button>
                    </div>
                  </Link>
                </div>
              </div>
              <div className="lg:w-1/2 flex  justify-center">
                <Image
                  src={ds3} // Replace with actual image path
                  alt="Data Science Career image"
                  width={500}
                  height={350}
                  className="rounded-lg object-cover w-full max-w-[500px]"
                />
              </div>
            </div>
          </li>
          <li>
            <Successstories />
          </li>
          <li>
            {" "}
            <Coursefee courseName={courseData.coursename} cardSection={true} />
          </li>
          <li>
            <Accordian data={dataScienceFaq} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-data-science-course-training-institute"
              terms={datascienceMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
