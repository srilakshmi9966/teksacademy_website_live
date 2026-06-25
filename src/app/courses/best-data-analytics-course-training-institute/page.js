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
import { TiStar } from "react-icons/ti";
import Coursefee from "@/app/components/Coursefee";
import Head from "next/head";
import Link from "next/link";
import { RiH3 } from "react-icons/ri";
export const metadata = {
  title: "Data Analytics Course in Hyderabad | Training & Certification",
  description:
    "Begin your journey with a trusted Data Analytics Course in Hyderabad. Experience practical training, expert mentoring, and placement support for career-ready skills.",
};
export default function DataAnalytics() {
  const dataAnalyticsFAQs = [
    {
      title:
        "What is data analytics and what makes it one of the top career choices today?",
      content:
        "Data analytics involves cleaning, organizing, and studying data to uncover valuable insights that help businesses make smarter decisions. It’s one of the top career choices today due to high demand, attractive salary potential, and relevance across industries. As companies increasingly depend on data-driven strategies, skilled analysts are in high demand.",
    },
    {
      title: "What is the scope of data analytics in India currently?",
      content:
        "The scope of data analytics in India is rapidly expanding across IT, finance, e-commerce, and healthcare. As every organization relies on data to guide decisions, the demand for professionals with analytical and visualization skills continues to grow steadily.",
    },
    {
      title: "Is data analytics easy for someone from a non-IT background?",
      content:
        "Yes. Many successful data analysts come from finance, HR, or marketing backgrounds. With structured learning and hands-on practice, it’s easy to build strong analytical and visualization skills even without prior coding or IT experience.",
    },
    {
      title: "Can I become a data analyst without coding knowledge?",
      content:
        "Yes, you can begin with tools like Excel and Power BI, which are beginner-friendly and require no coding. Later, learning basic SQL or Python helps handle larger datasets and improves your chances of landing better opportunities.",
    },
    {
      title: "How long does it take to become job-ready in data analytics?",
      content:
        "Yes, you can begin with tools like Excel and Power BI, which are beginner-friendly and require no coding. Later, learning basic SQL or Python helps handle larger datasets and improves your chances of landing better opportunities.",
    },
    {
      title: "What does a data analytics certification course include?",
      content:
        "A typical data analytics certification course covers tools like Excel, SQL, Power BI, Tableau, and Python. It also includes case studies and real-world datasets to help learners build practical data analysis and visualization skills.",
    },
    {
      title: "What are the most in-demand roles in data analytics?",
      content:
        "Top roles in data analytics include Data Analyst, Business Analyst, Reporting Analyst, and BI Developer. Professionals skilled in visualization, storytelling, and dashboard creation are especially valued by companies today.",
    },
    {
      title: "How much salary can a data analyst earn in India?",
      content:
        "EntEntry-level data analysts in India earn around ₹4 - 7 LPA, while experienced professionals can make ₹10 -15 LPA or more. Salaries depend on skills, experience, and proficiency in tools like Power BI, SQL, and Python.",
    },
    {
      title: "Which skills are most important for data analysts?",
      content:
        "Essential skills for data analysts include Python, SQL, Excel, Power BI, Tableau, and strong problem-solving abilities. Data storytelling and understanding automation or AI tools also enhance long-term career growth.",
    },
    {
      title: "What is the future of data analytics as a career in India?",
      content:
        "The future of data analytics in India is extremely promising. With industries becoming more data-driven, analysts who can combine technical skills with strategic thinking will find abundant opportunities in both domestic and global markets.",
    },
  ];

  const digitalMostSearched = [
    "Data analytics course",
    "Best Data Analytics course training in hyderabad",
    "Top data Analytics course training institute",
    "Best data Analytics course in hyderabad",
    "data analytics training institute in hyderabad",
    "Data analytics course with placement",
    "Data analytics course using Python",
    "Data analytics course using Excel and SQL",
    "Best online Data Analytics certification program",
  ];
  const courseData = {
    Rating: "4.6",
    Reviews: "982 Reviews",
    coursename: "Data-Analytics",
    Development_Course:
      "Data Analytics Course in Hyderabad – Training & Certification Program",
    Course_list: [
      "Learn SQL, Python, and Excel for powerful data analysis",
      "Master data visualization with Power BI and Tableau",
      "Gain expertise in statistical analysis and business intelligence",
      "Work with big data tools like Hadoop and Spark",
      "Explore predictive analytics and machine learning techniques",
      "Get hands-on experience with real-world datasets and projects",
    ],
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Data Analytics Course in Hyderabad | Training & Certification",
    description:
      "Begin your journey with a trusted Data Analytics Course in Hyderabad. Experience practical training, expert mentoring, and placement support for career-ready skills.",

    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com/courses/best-data-analytics-course-training-institute",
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
          streetAddress: "Hyderabad, Vizag, Bangalore",
          addressLocality: "Hyderabad, Vizag, Bangalore",
          addressRegion: "Telangana, Andhra Pradesh, Karnataka",
          addressCountry: "IN",
        },
      },
    },

    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "982",
    },

    review: [
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Yashwanth Thalari",
        },
        reviewBody:
          "The Data Analytics course at Teks Academy offered expert training in Python, SQL, and Power BI. Real-time projects helped me gain practical skills and confidently step into the analytics industry.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "John Manohar",
        },
        reviewBody:
          "Teks Academy is one of the top Data Analytics training institutes in Hyderabad. The course covered data wrangling, visualization, and storytelling using Tableau, Excel, and SQL.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Booma Jessika",
        },
        reviewBody:
          "This Data Analytics certification course blended theory with live projects, along with strong career support and tool-based learning. Teks Academy proved to be the best data analytics institute in Hyderabad.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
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
            {" "}
            <Tshirtsection />
          </li> */}
          <li>
            {/* paragraph 1 */}
           <div className="main_container mx-auto flex flex-col items-center">
  <div className="p-6 w-full px-2 sm:px-4 md:px-3 lg:px-0 text-justify font-light text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">

    {/* Heading */}
    <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] lg:pb-2 3xl:text-[2.5rem] font-medium text-left lg:text-center xs:pl-1 lg:pl-0">
      Data Analytics Course Overview
    </h3>

    {/* Content */}
    <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
      The Data Analytics program at Teks Academy is built for individuals who want
      to work confidently with data in real business contexts. Instead of focusing
      only on definitions or theory, the course introduces learners to how data is
      collected, structured, and transformed into insights that support
      decision-making. It is suitable for beginners as well as professionals who
      want to strengthen their analytical capabilities. The learning journey
      covers essential analytics concepts along with practical exposure to tools
      used in day-to-day data work. Participants learn how to handle datasets,
      identify trends, and communicate findings in a clear and structured manner.
      Training sessions are designed to be interactive, allowing learners to
      apply concepts immediately through guided exercises. This data analytics
      course in Hyderabad emphasizes skill development and practical
      understanding, helping learners build a strong foundation for analytics
      roles across different industries.
    </div>

    {/* Button */}
    <div className="w-full flex justify-start pl-1.5 2xl:pl-0">
      <Link
        href={`/forms/request-call-back${
          courseData === false
            ? ""
            : `?course=${encodeURIComponent(courseData.coursename)}`
        }`}
      >
        <div className="2xl:px-1 mb-5 text-start lg:mt-4">
          <button
            className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]
            2xl:h-9 2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem]
            3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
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
           <div className="main_container mx-auto flex flex-col items-center">
  <div className="p-6 w-full px-2 sm:px-4 md:px-3 lg:px-0 text-justify font-light text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">

    {/* Heading */}
    <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] lg:pb-2 3xl:text-[2.5rem] font-medium text-left lg:text-center xs:pl-1 lg:pl-0">
      Why Choose Us for Data Analytics Training
    </h3>

    {/* Paragraph */}
    <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem] mt-3">
      Teks Academy follows a learning-first approach where clarity and application are given more importance than speed or surface-level coverage. Training sessions are conducted by mentors who explain concepts step by step, ensuring learners understand the reasoning behind analytical methods rather than memorizing processes. We maintain a focused learning environment with structured modules and continuous guidance. Learners receive regular feedback on their progress, helping them identify areas for improvement early. This approach supports steady skill development and reduces the learning gap often seen in short-term programs. For learners seeking reliable data analytics training in Hyderabad, Teks Academy offers a balanced mix of academic discipline, practical exposure, and mentorship, making the learning experience both effective and engaging.
    </div>

    {/* CTA Button */}
    <div className="w-full flex justify-start pl-1.5 2xl:pl-0 mt-7">
      <Link
        href={`/discover/contact-us?course=${encodeURIComponent(
          courseData?.coursename || ""
        )}`}
      >
        <div className="2xl:px-1 mb-5 text-start lg:mt-4">
          <button
            className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px] 
            2xl:h-9 2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem]
            3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
            rounded-lg flex justify-center items-center font-normal"
          >
            Contact Us
          </button>
        </div>
      </Link>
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
          <div className="main_container mx-auto flex flex-col items-center">
  <div className="p-6 w-full px-2 sm:px-4 md:px-3 lg:px-0 text-justify font-light text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">

    {/* Heading */}
    <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] lg:pb-2 3xl:text-[2.5rem] font-medium text-left lg:text-center xs:pl-1 lg:pl-0">
      Course Benefits & What You Will Gain
    </h3>

    {/* Paragraph */}
    <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem] mt-3">
      This program helps learners develop the ability to think analytically and approach problems using data-backed reasoning. Through practical activities, participants gain experience in working with datasets, drawing insights, and presenting outcomes in a structured format that aligns with professional expectations. Beyond technical exposure, the course supports career readiness by helping learners understand how analytics roles function in real organizations. Guidance is provided on presenting skills effectively during interviews and adapting knowledge to workplace requirements. On successful completion, learners receive a recognized certification that validates their analytics knowledge and practical exposure. These outcomes help participants confidently pursue opportunities in analytics-related roles and apply their skills effectively in professional settings.
    </div>

    {/* CTA Button */}
    <div className="w-full flex justify-start pl-1.5 2xl:pl-0 mt-7">
      <Link
        href={`/forms/syllabus?course=${encodeURIComponent(
          courseData.coursename || ""
        )}`}
      >
        <div className="2xl:px-1 mb-5 text-start lg:mt-4">
          <button
            className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px] 
            2xl:h-9 2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem]
            3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
            rounded-lg flex justify-center items-center font-normal"
          >
            Download&nbsp;Syllabus
          </button>
        </div>
      </Link>
    </div>

  </div>
</div>

          </li>
          <li>
            <Successstories />
          </li>
          <li>
            <Coursefee courseName={courseData.coursename} cardSection={true} />
          </li>
          <li>
            <Accordian data={dataAnalyticsFAQs} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-data-analytics-course-training-institute"
              terms={digitalMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
