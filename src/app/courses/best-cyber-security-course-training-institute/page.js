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
  Reviews: "1962 Reviews",
  coursename: "Cybersecurity",
  Development_Course:
    "Cyber Security Course in Hyderabad - Become a Certified Security Analyst",
  Course_list: [
    "Learn ethical hacking, testing, and network security ",
    "Master tools like Wireshark, Metasploit, and more",
    "Understand cyber laws and risk management",
    "Get trained in endpoint security, firewalls, and cloud protection ",
    "Master with real-time cyber-attack simulations",
    "Build skills to crack roles like Cybersecurity Engineer & more",
  ],
};
export const metadata = {
  title: "Cyber Security Course in Hyderabad | Job-Oriented Training",
  description:
    "Learn Cyber Security Course in Hyderabad with Ethical Hacking, SOC, Network Security, SIEM, and real-time labs. Job-focused training with placement support.",
};
const cyberSecurityFAQs = [
  {
    title: "What is Cyber Security?",
    content:
      "Cyber Security involves protecting systems, networks, and data from digital attacks.",
  },
  {
    title: "Do I need prior knowledge to join this course?",
    content: "Basic computer knowledge is helpful but not required.",
  },
  {
    title: "What topics will I cover in this course?",
    content:
      "You will learn about network security, ethical hacking, encryption, and threat management.",
  },
  {
    title: "Is this course practical or theoretical?",
    content:
      "The course includes both practical labs and theoretical learning.",
  },
  {
    title: "What career opportunities are available after this course?",
    content:
      "You can work as a Cyber Security Analyst, Ethical Hacker, Network Security Engineer, or Incident Responder.",
  },
  {
    title: "Will I get certified after completing the course?",
    content:
      "Yes, Teks Academy provides a certificate upon successful completion.",
  },
  {
    title: "What tools will I use in this course?",
    content:
      "You will learn tools like Kali Linux, Wireshark, Metasploit, and Nmap.",
  },
  {
    title: "How long will it take to complete the course?",
    content: "The course typically lasts 2-3 months.",
  },
  {
    title: "Are there any prerequisites for this course?",
    content: "Basic understanding of computers and networking is helpful.",
  },
  {
    title: "Can I work from home after completing the course?",
    content:
      "Yes, Cyber Security roles like penetration testing can be done remotely.",
  },
  {
    title: "Is this course suitable for beginners?",
    content:
      "Yes, this course is designed for beginners, and you will learn everything from scratch.",
  },
  {
    title: "How can I prepare for the course?",
    content:
      "Familiarize yourself with basic networking concepts and computer operations.",
  },
  {
    title: "What is the job demand in Cyber Security?",
    content:
      "The demand for Cyber Security professionals is growing globally due to increasing cyber threats.",
  },
  {
    title: "Will the course include real-world scenarios?",
    content: "Yes, you will work on practical scenarios and simulations.",
  },
  {
    title: "What is the fee for this course?",
    content: "Please contact Teks Academy for the specific fee details.",
  },
];
const cybersecurityMostSearched = [
  "Best Cybersecurity Course in Hyderabad",
  "Cybersecurity training with placement",
  "Cybersecurity course for beginners",
  "Cybersecurity course with certification",
  "Cybersecurity online course",
  "Best cybersecurity certification program",
  "Cybersecurity course in India",
  "Cybersecurity bootcamp with job assistance",
  "Cybersecurity training with real time projects",
  "Cybersecurity analyst training program",
  "Ethical hacking and cybersecurity course",
];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Cyber Security Course in Hyderabad | Job-Oriented Training",
  description:
    "Learn Cyber Security Course in Hyderabad with Ethical Hacking, SOC, Network Security, SIEM, and real-time labs. Job-focused training with placement support.",

  provider: {
    "@type": "Organization",
    name: "Teks Academy",
    url: "https://teksacademy.com/courses/best-cyber-security-course-training-institute",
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
    reviewCount: "1962",
  },

  review: [
    {
      "@type": "Review",
      author: {
        "@type": "Person",
        name: "Bhavya Singarao",
      },
      reviewBody:
        "I am really enjoying my online Cyber Security course. The teaching is excellent with clear explanations and practical examples. The instructors are motivating, and the course is well-structured, helping me build strong career-ready skills.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
    },
    {
      "@type": "Review",
      author: {
        "@type": "Person",
        name: "Nagu Bharath",
      },
      reviewBody:
        "I had an excellent learning experience at Teks Academy in the Cyber Security domain. Trainers explain concepts clearly with real-world examples, and the hands-on sessions made complex topics easy to understand and apply.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
    },
    {
      "@type": "Review",
      author: {
        "@type": "Person",
        name: "Darling Divine",
      },
      reviewBody:
        "Teks Academy is a great place for learning Cyber Security. The course is well-structured with strong hands-on labs. Trainer Shashidhar Sir’s deep industry knowledge makes the sessions very effective.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
    },
  ],
};

export default function CyberSecurity() {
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
            <div className="flex flex-col py-7 lg:gap-3 p-1 main_container mx-auto ">
              <div>
                <h2 className="xs:text-[1rem] lg:text-center md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left pl-2 lg:pl-0 mb-2">
                  Cyber Security Course Overview
                </h2>
              </div>
              <div className="flex space-y-6">
                <div className="text-left text-xl ">
                  <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Cyber security today is not limited to hacking techniques or
                    tool usage—it is about understanding how digital systems are
                    attacked, monitored, and protected in real business
                    environments. The <span className="text-blue-600 font-normal"><Link href={"https://teksacademy.com/blogs/cyber-security-training-in-hyderabad"}>cyber security course</Link></span> in Hyderabad at Teks
                    Academy is built around this exact reality. Instead of
                    isolated topics, learners are trained on how security layers
                    work together across networks, applications, and cloud
                    platforms. The program introduces structured security
                    concepts such as threat modelling, vulnerability
                    identification, log analysis, and incident response
                    workflows. Learners work on guided lab scenarios that
                    reflect how security teams operate inside organizations,
                    making the learning process practical and outcome focused.
                    This approach aligns with how modern cyber security training
                    in Hyderabad is evaluated by employers—based on skill
                    readiness, not certificates alone. The course is suitable
                    for beginners and professionals looking to transition into
                    security roles with confidence and clarity.
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-start mt-3 lg:pl-8 2xl:pl-0">
                <Link
                  href={`/forms/request-call-back${courseData === false
                      ? ""
                      : `?course=${encodeURIComponent(courseData.coursename)}`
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
          </li>
          <li>
            <Excel />
          </li>
          <li>
            <Nutshell courseData={courseData} />
          </li>
          <li>
            {/* paragraph 2 */}
            <div className="flex flex-col py-7 lg:gap-4 p-1 main_container mx-auto ">
              <div>
                <h3 className="xs:text-[1rem] lg:text-center md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left pl-2 lg:pl-0 ">
                  Why Choose Teks Academy for Cyber Security Training
                </h3>
              </div>
              <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Teks Academy is recognized as a best cyber security institute in
                Hyderabad because of its outcome-driven training approach and
                strong industry alignment. Our trainers are active professionals
                with real incident-handling experience, not just academic
                backgrounds. This ensures learners understand how cyber threats
                are identified, analysed, and mitigated in live environments.
                The course structure follows job-role mapping used by top cyber
                security training institutes in Hyderabad, covering analyst, SOC
                engineer, and security operations roles. Students benefit from
                guided labs, real-time attack simulations, and mentor-led
                troubleshooting sessions. With options for classroom learning,
                and cyber security training online, Teks Academy supports
                multiple learning preferences. Personalized mentoring, interview
                preparation, and continuous assessments make this cyber security
                academy a trusted choice for learners serious about long-term
                growth in information security
              </div>
              <div className="w-full flex justify-start mt-3 lg:pl-8 2xl:pl-0">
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
            {/* paragraph 3 */}
            <div className="flex flex-col py-7 lg:gap-4  p-1 main_container mx-auto ">
              <div>
                <h3 className="xs:text-[1rem] lg:text-center md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left pl-2 lg:pl-0 ">
                  Course Benefits & Career Opportunities
                </h3>
              </div>
              <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                After completing this program, learners gain industry-aligned
                capabilities that meet current hiring standards in the cyber
                security market. The training equips students with practical
                exposure to security monitoring, vulnerability handling, and
                risk mitigation practices that organizations expect from entry-
                to mid-level professionals. These skills align with how security
                teams operate across IT services, SaaS companies, and enterprise
                environments. From a career perspective, learners become
                eligible for roles such as SOC Analyst, Security Analyst,
                Network Security Executive, and Junior Cyber Defense Specialist.
                These positions are widely demanded due to increased regulatory
                compliance, cloud adoption, and rising cyber threats. Market
                trends indicate consistent demand for trained professionals with
                hands-on knowledge rather than purely theoretical backgrounds.
                In addition to job readiness, learners benefit from improved
                career stability, scalable salary growth, and opportunities to
                advance into specialized domains such as cloud security, threat
                intelligence, and governance, risk, and compliance (GRC). This
                makes the course a strong foundation for long-term growth in the
                cyber security industry.
              </div>
              <div className="mt-8 mb-5 flex justify-start text-center xs:pl-2 md:pl-6 lg:pl-0">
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
            <Accordian data={cyberSecurityFAQs} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-cyber-security-course-training-institute"
              terms={cybersecurityMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
