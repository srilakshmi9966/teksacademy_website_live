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
const dm1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/dm1.webp";
const dm2 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/dm2.webp";
const dm3 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/dm3.webp";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
export const metadata = {
  title: "Digital Marketing Course in Hyderabad | Best Training Institute",
  description:
    "Join the top Digital Marketing Course Training in Hyderabad with expert mentors, real-time projects, and placement support. Enrol now at the leading institute.",
};
export default function DigitalMarketing() {
  const digitalMostSearched = [
    "Digital marketing course",
    "Digital marketing course with placement",
    "Digital marketing training institute",
    "Digital marketing course in ameerpet",
    "Best digital marketing course online",
    "Digital marketing course in hyderabad",
    "Digital marketing course in dilsukhnagar",
    "Best digital marketing course online",
    "Digital marketing course near me",
    "Google digital marketing course",
    "Google seo course",
    "Digital marketing institute near me",
    "Learn digital marketing",
    "Certificate in Digital marketing course",
    "Advanced digital marketing course",
    "Online social media marketing course",
    "Best online digital marketing training",
    "Performance marketing course",
    "Digital marketing course with placement",
  ];
  const courseData = {
    Rating: "5.0",
    Reviews: "1265 Reviews",
    coursename: "Digital-Marketing",
    Development_Course:
      "Digital Marketing Course in Hyderabad – Online & Classroom Training",
    Course_list: [
      "Gain expertise in SEO, Google Ads, & Social Media Marketing",
      "Learn content marketing, email marketing, & affiliate marketing",
      "Explore viral content strategies to grow brands organically",
      "Get practical experience with real-world campaigns",
      "Work with leading tools like Google Analytics, SEMrush & more",
      "Master high-demand skills to land top digital marketing roles",
    ],
  };
  const digitalMarketingFaq = [
    {
      title: "What is digital marketing and what do you learn from it?",
      content:
        "Digital marketing is all about connecting businesses with customers online through platforms like Google, social media, and email. Learners gain practical skills in SEO, Google Ads, content creation, analytics, and campaign management — preparing them for roles in marketing, freelancing, or business growth.",
    },
    {
      title:
        "Why should I learn digital marketing now when AI tools are emerging?",
      content:
        "Learning digital marketing today means learning to work with AI, not against it. AI tools speed up and optimize marketing tasks, but understanding consumer behavior, trends, and creative strategy still requires human skill — making this the perfect time to start.",
    },
    {
      title:
        "Do you need a marketing background to take a digital marketing course?",
      content:
        "Not at all. Anyone from any educational or professional background can learn digital marketing. The course focuses on practical learning — from social media and SEO to analytics — helping both beginners and professionals start or grow their online careers.",
    },
    {
      title: "How long does it take to learn digital marketing from scratch?",
      content:
        "It usually takes about 3 to 6 months to learn digital marketing thoroughly. With consistent practice and mentorship, students can master key areas like SEO, SEM, social media marketing, content strategy, email campaigns, and analytics within this period.",
    },
    {
      title:
        "Can I start freelancing after completing a digital marketing course?",
      content:
        " Yes. After completing training, learners can confidently manage clients, create ad campaigns, and analyze results. These skills form a solid foundation for freelancing or remote digital marketing work.",
    },
    {
      title:
        "Can I work for international companies after completing a digital marketing course?",
      content:
        "Yes, many global companies hire certified digital marketers remotely. With the right skills, you can manage international campaigns, work with overseas clients, and apply for global opportunities on platforms like LinkedIn or Indeed.",
    },
    {
      title:
        "Which digital marketing specialization has the highest demand currently?",
      content:
        "Performance marketing, SEO, and analytics are the most in-demand specializations today. These roles focus on measurable growth and help companies scale their online presence effectively.",
    },
    {
      title: "What is the digital marketing course fee in Hyderabad?",
      content:
        "Digital marketing course fees in Hyderabad typically range between ₹35,000 and ₹50,000, depending on duration and certification level. Most institutes offer flexible payment options and practical, hands-on training that make the investment worthwhile",
    },
    {
      title:
        "What is the average salary after completing a digital marketing course?",
      content:
        "Freshers in digital marketing usually earn between ₹3 - 5 LPA. With experience in SEO, analytics, or paid campaigns, professionals can earn much higher depending on skills and specialization.",
    },
    {
      title: "What’s the future of digital marketing as a career in India?",
      content:
        ". The future of digital marketing is highly promising. As AI, automation, and online businesses continue to grow, skilled marketers who can blend creativity with data-driven decision-making will remain in high demand.",
    },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Digital Marketing Course in Hyderabad | Best Training Institute",
    description:
      "Join the top Digital Marketing Course Training in Hyderabad with expert mentors, real-time projects, and placement support. Enrol now at the leading institute.",
    url: "https://teksacademy.com/courses/best-digital-marketing-course-training-institute",

    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com/courses/best-digital-marketing-course-training-institute",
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
      reviewCount: "1265",
    },

    review: [
      {
        "@type": "Review",
        reviewBody:
          "I completed my Digital Marketing course at Teks Academy, and it was a fantastic learning experience. The faculty is highly knowledgeable, and the practical sessions helped me gain confidence.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "K Kiranjyothi",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "I finished my Digital Marketing course from Teks Academy. The institution maintains a high teaching standard and provides LMS access, CRT classes, internship after course completion, and interview training. A great platform for learning and job placements.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Mahesh Babu Gadde",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "I joined Teks Academy for the Digital Marketing course, and it has been a great experience. Trainers explain every topic with real-time examples. I received hands-on training in SEO, Google Ads, and Social Media Marketing. Highly recommended for building a strong career.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Ramindla Pravalika",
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
           <div className="flex flex-col py-6 gap-4 mx-auto main_container">
  <div className="flex flex-col gap-y-4">
    <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-4">
      
      {/* Left Content */}
      <div className="px-2 text-justify font-light sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">
        
        <h2 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
          Advanced Digital Marketing Course Overview
        </h2>

        <div className="text-justify xs:p-1 3xl:leading-9 font-light sm:px-1 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
          This Digital Marketing Training in Hyderabad is designed for learners
          who want practical, career-ready skills rather than surface-level
          theory. At Teks Academy, the program focuses on how digital marketing
          works in real business environments—how brands attract traffic,
          convert users, and measure performance. The curriculum covers search
          engine optimization, paid advertising, social media strategy, content
          planning, analytics, and automation, all aligned with current
          industry practices.
        </div>

        <div className="text-justify xs:p-1 mt-3 3xl:leading-9 font-light sm:px-1 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
          Training is delivered through both online and classroom formats,
          allowing learners to choose a mode that fits their schedule while
          receiving the same depth of instruction. Each module is supported by
          live demonstrations, hands-on exercises, and real campaign examples.
          By the end of the course, students are prepared to apply{" "}
          <span className="text-blue-600 font-normal">
            <Link href="https://teksacademy.com/blogs/digital-marketing-strategies">
              digital marketing strategies
            </Link>
          </span>{" "}
          confidently across multiple platforms and business models.
        </div>

        {/* CTA */}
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
                className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px] 2xl:h-9 
                2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 
                3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                rounded-lg flex justify-center items-center font-normal"
              >
                Request Call Back
              </button>
            </div>
          </Link>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex justify-center">
        <Image
          src={dm1}
          width={400}
          height={100}
          className="w-full max-w-sm h-auto p-3"
          alt="Digital Marketing Career image"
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
    <div className="grid grid-cols-1 lg:grid-cols-[100%] gap-4">

      {/* Content */}
      <div className="px-2 text-justify font-light sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">

        <h3 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium lg:text-center xs:text-left xs:pl-1 lg:pl-0">
          Why Choose This Course Program
        </h3>

        <div className="text-justify xs:p-1 mt-3 3xl:leading-9 font-light sm:px-1 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
          Choosing the right digital marketing Course program is critical for
          long-term career growth.{" "}
          Teks Academy
          emphasizes expertise, credibility, and real-world relevance in every
          aspect of training. Sessions are led by experienced professionals who
          actively work in digital marketing, ensuring learners gain insights
          based on current trends and market demands rather than outdated
          concepts. The learning environment encourages questions, discussion,
          and practical problem-solving, helping students build confidence
          alongside technical skills. Special attention is given to
          understanding search behaviour, audience intent, and data-driven
          decision-making—key factors that employers look for today. Learners
          also receive structured guidance, performance feedback, and career
          support throughout the program. This combination of expert mentorship,
          applied learning, and professional support makes the training suitable
          for beginners, career switchers, and working professionals aiming to
          advance in the digital marketing field.
        </div>

        {/* CTA */}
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
           <div className="flex flex-col py-6 gap-4 mx-auto main_container">
  <div className="flex flex-col gap-y-4">
    <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-4">

      {/* Left Content */}
      <div className="px-2 text-justify font-light sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">

        <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
          Course Benefits – What You Will Gain
        </h3>

        <div className="text-justify xs:p-1 3xl:leading-9 font-light sm:px-1 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
          This Training equips learners with skills that are directly applicable
          to real business scenarios. You will learn how to plan and execute
          marketing campaigns, improve website visibility, analyze user
          behaviour, and optimize performance using industry-standard tools.
          The course helps you develop both strategic thinking and hands-on
          execution abilities, which are essential for modern digital roles.
          Beyond technical skills, the Course focuses on building professional
          readiness. Learners gain clarity on career paths, practical exposure
          through assignments, and support for interviews and placements.
          Whether your goal is to secure a marketing role, grow a business, or
          work independently, the knowledge gained here is designed to be
          sustainable and future-proof. By completing this course, you
          position yourself as a confident digital marketer with practical
          experience, strong fundamentals, and the ability to adapt to
          evolving digital platforms.
        </div>

        {/* CTA */}
        <div className="w-full flex justify-center xs:justify-start lg:pl-1 2xl:pl-0">
          <Link
            href={`/forms/syllabus?course=${encodeURIComponent(
              courseData.coursename || ""
            )}`}
          >
            <div className="lg:px-2 2xl:px-1 mt-8 mb-5 text-start">
              <button
                className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px] 2xl:h-9
                2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem]
                3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                rounded-lg flex justify-center items-center font-normal"
              >
                Download&nbsp;Syllabus
              </button>
            </div>
          </Link>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex justify-center">
        <Image
          src={dm3}
          alt="Digital Marketing Career"
          width={400}
          height={100}
          className="w-full max-w-sm h-auto p-3"
        />
      </div>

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
            <Accordian data={digitalMarketingFaq} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-digital-marketing-course-training-institute"
              terms={digitalMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
