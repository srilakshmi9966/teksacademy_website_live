

import Link from 'next/link';
import Coursepagebanner from '../../components/Coursepagebanner'
import Partners from '../../components/Partners'
import Partnershiptabs from '../../components/Partnershiptabs'
import Tshirtsection from '../../components/Tshirtsection'
import Excel from '../../components/Excel'
import Nutshell from '../../components/Nutshell'
import Workingprofessinal from '../../components/Workingprofessional'
import Hiringcompanies from '../../components/Hiringcompanies'
import Coursefee from '../../components/Coursefee'
import Accordian from '../../components/Accordian'
import MostSearchedTerms from '../../components/MostSearchedTerms'
import Bfsicoursepagebanner from '@/app/components/Bfsicoursepagebanner';
import { BsFillQuestionSquareFill } from 'react-icons/bs';
import { MdLibraryBooks, MdOutlinePerson2 } from 'react-icons/md';
import { BiSolidBank } from 'react-icons/bi';
import { VscFileSubmodule } from 'react-icons/vsc';
import { GrFormSchedule } from 'react-icons/gr';
import { FaCheckCircle } from "react-icons/fa";

export const metadata = {
  title: "PMP Certification Course in Hyderabad | Training with Experts",
  description:
    "Advance your career with our PMP Certification Course in Hyderabad. Get expert-led training, real-time projects, and exam-focused coaching with full support.",
};
export default function PMP() {
  const courseData = {
    Rating: "4.8",
    Reviews: "9862 Reviews",
    coursename: "PMP-Course",
    Development_Course:
      "PMP Certification Course in Hyderabad",
    Course_list: [
      "Master leadership, team building, and management skills.",

      "Learn practical tools for risk, budget, and operations.  ",

      "know communication, negotiation, and conflict resolution",

      "Understand project governance, and change management",

      "Prepare with real-world project simulations and case studies",

      "Earn a globally recognized project management certification",
    ],
  };
  const PMPFAQs = [
    {
      title: "What is PMP and why is it important?",
      content:
        "PMP (Project Management Professional) is a globally recognized certification for project managers. It validates your ability to lead and manage projects effectively, enhancing your credibility, career prospects, and earning potential across industries.",
    },
    {
      title: "How do I know if PMP is right for me?",
      content:
        "If you manage projects, lead teams, coordinate tasks, or aspire to leadership roles, PMP is the right choice. It's ideal for professionals aiming to advance their project management skills.",
    },
    {
      title: "What does the PMP course cover?",
      content:
        "The PMP course teaches you to plan, lead, and manage projects like a pro—covering timelines, resources, risk, teams, and more. It prepares you for the official PMP certification exam and real-world project challenges.",
    },
    {
      title: "How long does it take to complete the PMP course?",
      content:
        "Typically, it takes 6–12 weeks to complete the PMP course, depending on your personal schedule and learning pace.",
    },
    {
      title: "Will I get a certificate after completing the course?",
      content:
        "Yes! You will receive a course completion certificate, and we also guide you in preparing for the official PMP certification exam by PMI — the global standard for project managers.",
    },
    {
      title: "Is any prior experience required for the PMP exam?",
      content:
        "Yes. PMI requires either a 4-year degree with 36 months of project experience, or a high school diploma/diploma with 60 months of experience to be eligible for the PMP exam.",
    },
    {
      title: "Do companies prefer PMP-certified professionals?",
      content:
        "Absolutely. PMP-certified professionals are highly valued for their proven project management skills, making PMP a preferred or required qualification for many leadership roles.",
    },
    {
      title: "What’s the average salary after completing PMP?",
      content:
        "PMP-certified professionals typically earn 25% more than non-certified peers. In India, salaries range from ₹8 LPA to ₹20+ LPA depending on industry and experience, with higher earnings globally.",
    },
    {
      title: "Is a technical background needed for the PMP course?",
      content:
        "No technical background is needed. PMP is applicable across industries like IT, construction, healthcare, finance, and more.",
    },
    {
      title: "What job roles can I apply for after PMP?",
      content:
        "After completing PMP, you can pursue roles such as Project Manager, Program Manager, PMO Lead, Product Manager, or Consultant.",
    },
    {
      title: "How do I choose the right PMP course?",
      content:
        "Choose a PMI-aligned course taught by certified experts, with mock tests, mentorship, and flexible learning. At Teks Academy, we offer all these to help you clear the exam and grow your career.",
    },
    {
      title: "Will I be able to build my portfolio?",
      content:
        "Yes. The course at Teks Academy includes real-world projects, templates, and case studies, helping you build a strong, job-ready portfolio.",
    },
    {
      title: "Will I get access to study materials?",
      content:
        "Yes. You’ll have full access to all course content, including study materials, recordings, mock tests, and templates — everything needed to prepare and succeed.",
    },
    {
      title: "What makes PMP stand out from other certifications?",
      content:
        "PMP is globally recognized, focused on practical leadership, and backed by PMI — the leading authority in project management worldwide.",
    },
    {
      title: "Will this course make me job-ready or just exam-ready?",
      content:
        "Both. Teks Academy’s PMP training prepares you to clear the exam and apply project management skills effectively in real-world scenarios.",
    },
    {
      title: "Is PMP still relevant in 2025 and beyond?",
      content:
        "Yes. PMP remains one of the most in-demand certifications. It evolves with modern methodologies like Agile and Hybrid, ensuring long-term relevance and career growth.",
    },
    {
      title: "What are Agile and Hybrid trends?",
      content:
        "Agile is a flexible, iterative approach to project delivery. Hybrid combines Agile and traditional methods for better control and speed. PMP now includes both to reflect current project practices.",
    },
    {
      title: "What if I’ve failed the PMP exam before?",
      content:
        "Don't worry! Many learners don’t pass on the first try. With proper guidance and support, you can succeed. Teks Academy will help you strategize and come back stronger.",
    },
    {
      title: "Is PMP useful if I plan to start my own business?",
      content:
        "Definitely. PMP equips you with essential skills like planning, budgeting, risk management, and team leadership — all critical for running a successful business.",
    },
    {
      title: "Can PMP help me work abroad?",
      content:
        "Yes! PMP is recognized in over 200 countries and is often required by international employers for project leadership roles.",
    },
  ];

  const PMPKeywords = [
    "best pmp certification training in hyderabad",
    "pmp certification course in hyderabad",
    "best pmp course in hyderabad",
    "pmp course training",
    "pmp training",
    "pmp training in hyderabad",
    "project management",
    "project management certification courses",
    "project management certification online",
    "project management courses",
    "project management training",
  ];
  const features =[
    'Achieve PMP Certification in Just 40Hrs.',
    '1,00+ Expert-Led Video Solutions for PMP Questions ',
    'Guided Learning by Certified Project Managers ',
    'Practice with 11+ Realistic PMP Mock Exams ',
    'Master Concepts with Practice Questions ',
    'Access Unlimited Concept Revision Sessions ',
    'Custom-Built Study Plan for Every Learner',
    'Interactive Session with Recently Certified PMP Professionals',
    'Solve 200 High-Probability PMI-Style Questions ',
    'Complimentary Jira & Agile (ACP) Training '
  ]
  return (
    <>

      <div>
        <Bfsicoursepagebanner courseData={courseData} />
        <Partners />
      </div>
      <section className="section">
        <ul>
          {/* <li>
            <Partnershiptabs />
          </li> */}
          <li>
            <div className="flex flex-col py-7  main_container mx-auto ">
              <div>
                <h3 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-4 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Best Project Management Program with <span className='text-[#2a619d]'>Certification</span>
                </h3>
              </div>
              <div>
 
                <div className='grid lg:grid-cols-2 gap-y-2 pt-8 main_container'>
      {features.map((feature, index) => (
        <div key={index} className='flex pt-3 xs:pl-3 lg:pl-0'>
          <div>
            <FaCheckCircle className='lg:w-12 lg:h-12 xs:w-8 xs:h-8 text-[#2a619d] lg:p-3 xs:p-2' />
          </div>
         
            <div className='pl-3 pt-2 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]'>
              {feature}
            </div>
          
        </div>
      ))}
    </div>


              </div>
            </div>
          </li>
          <li>
            {/* paragraph 1 */}
            <div className="main_container mx-auto flex flex-col lg:flex-row items-center py-16 gap-4">
              {/* Left Side Content */}
              <div className="lg:w-full text-left ">
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-4 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Become a PMP-Certified Leader in Just 40 hours <br />
                </h2>
                <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Teks Academy offers a Certified Project Management Program designed to
                  shape future-ready leaders in just 6 months. Aligned with global PMP
                  standards, this course equips professionals with advanced knowledge in
                  leadership, project governance, risk control, and operations management.
                  If you're searching for the best PMP training with placement support,
                  this course blends in-depth theory with hands-on project execution.
                  Learn to manage timelines, teams, budgets, and stakeholder
                  communication — everything needed to run successful projects in IT,
                  construction, finance, and beyond.
                </div>

                <div className="w-full flex justify-center lg:pl-8 2xl:pl-0 pt-4">
                  <Link
                    href={`/forms/request-call-back${courseData === false
                        ? ""
                        : `?course=${encodeURIComponent(courseData.coursename)}`
                      }`}
                  >
                    <div className="lg:px-8 2xl:px-1 px-7 pt-3">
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
            <div className="main_container flex flex-col py-16 gap-4  mx-auto ">
              <div>
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-4 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Top Project Management Training in Hyderabad
                  <br></br>
                  Expertise with Industry Skills
                </h2>
              </div>
              <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                This project management certification course in Hyderabad is perfect for
                professionals, graduates, and team leads aiming to upskill for senior roles.
                The curriculum covers 12 core competencies including Leadership, Time Management,
                Communication, Negotiation, Risk Management, Problem-Solving, and Project
                Governance. You’ll also learn Budget Planning, Customer Service, Conflict
                Management, and how to lead organizational change. Designed by industry
                veterans, the course emphasizes practical knowledge — delivered through case
                studies, simulations, and team-based project labs — ensuring you can
                confidently lead in real-world scenarios
              </div>
              <div className="w-full flex justify-center  pt-4">
                <Link
                  href={`/discover/contact-us?course=${encodeURIComponent(
                    courseData?.coursename || ""
                  )}`}
                >
                  <div className="lg:px-8 2xl:px-1 px-7">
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
            <Hiringcompanies courseData={courseData} />
          </li>
          <li>
            {/* paragraph 3*/}
            <div className="main_container flex flex-col py-16 gap-4  mx-auto ">
              <div>
                <h3 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-4 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  PMP Training with Placement Support
                  <br />
                  Nurturing a Leadership Career!
                </h3>
              </div>
              <div className="text-left text-xl ">
                <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  What makes this one of the most trusted project management training programs
                  is its all-in-one career-building ecosystem. Beyond certification, students
                  receive personalized support — from resume-building to mock interviews. With
                  hiring networks across IT firms, consultancies, infrastructure, and financial
                  services, Teks Academy ensures you don’t just learn — you get placed. Whether
                  your goal is to become a Project Manager, Program Lead, Scrum Master, or Operations
                  Head, this PMP certification course is your launchpad into high-growth,
                  leadership-driven roles.
                </div>
              </div>
              <div className="flex justify-start items-center  lg:pl-0 pt-4 xs:pl-4 md:pl-6 ">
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
            {" "}
            <Coursefee courseName={courseData.coursename} cardSection={false} />
          </li>
          <li>
            <Accordian data={PMPFAQs} />
          </li>
          <li>
            <MostSearchedTerms
              course="project-management-certification-course"
              terms={PMPKeywords}
            />
          </li>
        </ul>
      </section>

    </>
  )
}


