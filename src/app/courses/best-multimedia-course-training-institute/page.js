import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Partners from "@/app/components/Partners";
import Coursepagebanner from "@/app/components/Coursepagebanner";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Tshirtsection from "@/app/components/Tshirtsection";
import Excel from "@/app/components/Excel";
import Nutshell from "@/app/components/Nutshell";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import Workingprofessinal from "@/app/components/Workingprofessional";
import Successstories from "@/app/components/Successstories";
import Accordian from "@/app/components/Accordian";
import Coursefee from "@/app/components/Coursefee";

import Head from "next/head";
import { TiStar } from "react-icons/ti";
import Link from "next/link";
export const metadata = {
  title: "Multimedia Training in Hyderabad | Top Animation Institute",
  description:
    "Get multimedia training in Hyderabad with expert-led animation, 3D, and graphic design courses. Join a top institute and build strong, job-ready skills.",
};
export default function MultiMedia() {
  const multimediaMostSearched = [
    "3d animation course",
    "3d animation training",
    "animation and multimedia",
    "animation and multimedia course",
    "animation course",
    "animation training",
    "animation training institute in hyderabad",
    "best vfx institute in hyderabad",
    "courses in animation & multimedia",
    "multimedia and mass communication",
    "multimedia animation course",
    "multimedia course",
    "multimedia course in ameerpet",
    "multimedia course in hyderabad",
    "multimedia training institute near me",
    "online animation courses",
    "vfx classes",
    "vfx course",
    "vfx course in hyderabad",
    "vfx training institute",
  ];
  const courseData = {
    Rating: "4.7",
    Reviews: "962 Reviews",
    coursename: "Multimedia-Course",
    Development_Course: "Multimedia Training in Hyderabad – Learn Animation, 3D & Graphic Design",
    Course_list: [
      "Learn Graphic Design, Motion Graphics & Video Editing",
      "Master Photoshop, Illustrator, Premiere Pro & After Effects",
      "Work on 2D/3D Animation, Visual Effects & Digital Art",
      "Develop UI/UX Design Skills for Web & App Interfaces",
      "Create Stunning Portfolios with Real-World Projects",
      "Secure High-Paying Jobs in Media, Advertising & Gaming",
    ],
  };
  const multimediaFaq = [
    {
      title: "What is the TEKS Academy Multimedia course?",
      content:
        "The TEKS Academy Multimedia course is designed to train students in graphic design, video editing, animation, and interactive media, equipping them with industry-relevant skills.",
    },
    {
      title:
        "What are the supports available to the students during and after the course?",
      content:
        "Students receive mentorship, hands-on training, access to course materials, and post-course support, including career guidance and networking opportunities.",
    },
    {
      title:
        "What are the prerequisites for enrolling in the TEKS Academy Multimedia course?",
      content:
        "There are no strict prerequisites, but a basic understanding of computers and a creative mindset can be beneficial.",
    },
    {
      title: "Can I access the course content after completing it?",
      content:
        "Yes! Students will have lifetime access to course materials, project files, and recorded sessions for reference.",
    },
    {
      title:
        "What software applications are used in the TEKS Academy Multimedia course?",
      content:
        "The course covers industry-standard tools such as Adobe Photoshop, Illustrator, Premiere Pro, After Effects, and other multimedia software.",
    },
    {
      title:
        "What career opportunities are available to graduates of the TEKS Academy Multimedia course?",
      content:
        "Graduates can pursue careers as Graphic Designers, Video Editors, 3D Animators, Motion Graphics Artists, UI/UX Designers, and more.",
    },
    {
      title:
        "Are there any scholarships or financial aid options available for the TEKS Academy Multimedia course?",
      content:
        "Yes! TEKS Academy provides financial aid, scholarships, and flexible payment plans for eligible students.",
    },
    {
      title:
        "Will I be able to build a portfolio of work during the TEKS Academy Multimedia course?",
      content:
        "Absolutely! Students will work on real-world projects and build a professional portfolio to showcase their skills to potential employers.",
    },
    {
      title:
        "Are there any job placement assistance services available after completing the Multimedia course?",
      content:
        "Yes! TEKS Academy offers job placement support, resume-building guidance, and interview preparation for students completing the course.",
    },
    {
      title: "Can I get a demo for the Multimedia course Program?",
      content:
        "Yes! You can schedule a free demo session to learn more about the course structure and teaching methodology.",
    },
  ];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Multimedia Training in Hyderabad – Learn Animation, 3D & Graphic Design",
  description:
    "Get multimedia training in Hyderabad with expert-led animation, 3D, and graphic design courses. Join a top institute and build strong, job-ready skills.",
  url: "https://teksacademy.com/courses/best-multimedia-course-training-institute",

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
    ratingValue: "4.7",
    reviewCount: "962",
  },

  review: [
    {
      "@type": "Review",
      reviewBody:
        "Teks Academy's Multimedia training course covered Graphic Design, Video editing, 3D Animation, and motion graphics, preparing me for the creative industry.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Jakkula Shiva",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "The Best Multimedia Course in Hyderabad provided hands-on training in Photoshop, Illustrator, After Effects, and Blender, ensuring my career success in animation and digital media.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "S. Srivalli",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "Teks Academy's best multimedia course in Hyderabad offered training in video editing, motion graphics, and 3D animation, ensuring expertise in digital media, creative designing, and animation industry trends.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "M Vikram Naik",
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
            <div className="flex flex-col justify-center py-7 lg:gap-3 p-1 main_container mx-auto ">
              <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                Level Up Your Creativity with Advanced Multimedia Training
              </h2>
              <div className="text-justify   xs:p-2 3xl:leading-9 md:justify-start font-light sm:px-2 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Hey visual storytellers, master limitless creativity with the
                top multimedia course. Here you will learn animation, graphic
                design, video editing, VFX, motion graphics, and many more
                trending and latest modules. Do you know? Many industries like
                gaming, advertising, filmmaking, and digital marketing are
                dependent on multimedia. So, the demand for skilled multimedia
                professionals is huge. It’s the right time for you to take the
                advanced multimedia training and upskill yourself.
              </div>
              <div className="text-justify   xs:p-2 3xl:leading-9 md:justify-start font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Choosing the course is not that simple. Always you need to
                select the training that covers industry crafted curriculum,
                expert trainers, and 100% placement assistance. Here we are
                at Teks Academy - the best multimedia training institute in Hyderabad, we
                also train beginners and make them experts in advanced tools
                used in multimedia.
              </div>
              <div className="w-full flex justify-start  lg:pl-8 2xl:pl-0">
                <Link
                  href={`/forms/request-call-back${
                    courseData === false
                      ? ""
                      : `?course=${encodeURIComponent(courseData.coursename)}`
                  }`}
                >
                  <div className="lg:px-8 2xl:px-1 mt-2 px-2">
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
            <div className="flex flex-col py-7  lg:gap-3 p-1 main_container mx-auto ">
              <div>
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center  leading-tight">
                  Teks Academy Provides You the Best Animation Training!
                </h2>
              </div>
              <div className="text-justify   xs:p-2 3xl:leading-9 md:justify-start font-light sm:px-2 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                As a leading animation training institute, we offer you
                expert-led courses designed to help you master animation and
                multimedia.
              </div>
              <div className="text-left lg:text-xl  xs:pl-2 3xl:leading-9 font-medium sm:px-4 md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Our comprehensive curriculum includes:
              </div>
              <div className="">
                {[
                  "Character animation",
                  "Visual effects",
                  "3D modeling",
                  "Motion graphics",
                  "Video production",
                  "Digital painting",
                ].map((role, index) => (
                  <div
                    key={index}
                    className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"
                  >
                    <TiStar className="text-md  text-[#FE543D] mr-2   " />

                    {role}
                  </div>
                ))}
              </div>
              <div className="text-justify   xs:p-2 3xl:leading-9 md:justify-start font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Along with these we also focus on many trending concepts and add
                to our curriculum according to the industry changes . Also, we
                provide you with real-world exposure through live projects,
                practical assignments, and expert mentorship. We online
                animation courses and offline classes, ensuring flexibility for
                both students and working professionals.
              </div>
              <div className="w-full flex justify-start lg:pl-8 2xl:pl-0">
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
            <Hiringcompanies courseData={courseData}/>
          </li>
          <li>
            {/* paragraph 3*/}
            <div className="flex flex-col py-7 lg:gap-3 p-1  main_container mx-auto ">
              <div>
                <h3 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center  leading-tight">
                  Start Your High-Paying Career in Multimedia!
                </h3>
              </div>
              <div>
                <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  We all know that the world of animation and multimedia is in
                  the boom. Many top companies like Disney, Pixar, Netflix,
                  Marvel Studios, and top gaming firms are welcoming the new
                  talents.
                </div>
                <div className="text-left lg:text-xl  xs:pl-2 3xl:leading-9 font-medium sm:px-4 md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  The trending job roles you can choose after training are:
                </div>
                <span className="flex flex-row mt-2 items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  <TiStar className="text-md  text-[#FE543D] mr-2  " />
                  2D/3D Animator
                </span>
                <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  <TiStar className="text-md text-[#FE543D] mr-2" />
                  VFX Artist
                </span>
                <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  <TiStar className="text-md text-[#FE543D] mr-2" />
                  Motion Graphics Designer
                </span>
                <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  <TiStar className="text-md text-[#FE543D] mr-2" />
                  Game Designer
                </span>
                <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  <TiStar className="text-md text-[#FE543D] mr-2" />
                  Video Editor
                </span>
                <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  <TiStar className="text-md text-[#FE543D] mr-2" />
                  Multimedia Specialist
                </span>
                <div className="text-justify  mt-2 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Because of these high-paying job roles, this is the best time
                  for you to choose the top multimedia course and enter into
                  this trending field. You must be beneficial with the
                  industry-ready training in storyboarding, visual effects,
                  post-production, and CGI techniques. Salaries for skilled
                  professionals ranges from ₹5 LPA to ₹15 LPA, making it a
                  lucrative career for you.
                </div>
              </div>
              <div className="mt-3 mb-5 flex justify-start text-center xs:pl-2 md:pl-5 lg:pl-0">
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
            <Coursefee courseName={courseData.coursename} cardSection={true} />
          </li>
          <li>
            <Accordian data={multimediaFaq} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-multimedia-course-training-institute"
              terms={multimediaMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
