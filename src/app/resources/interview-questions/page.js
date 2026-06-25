export const metadata = {
  title: "Top IT Interview Questions & Answers – Teks Academy",
  description:
    "Prepare with frequently asked interview questions at Teks Academy & ace your job interviews!",
};
import Link from "next/link";
import Image from "next/image";

const courses = [
  {
    title: "Full Stack Python",
    description: "Master Python, Django, and REST API development.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp",
    url: "/interview-questions/python-interview-questions",
    alt: "Full Stack Python",
  },
  {
    title: "Full Stack Java",
    description: "Become a Java expert with Spring Boot and Microservices.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp",
    url: "/interview-questions/java-interview-questions",
    alt: "Full Stack java",
  },
  {
    title: "Data Science",
    description: "Learn AI, ML, Deep Learning, and Big Data Analytics.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp",
    url: "/interview-questions/data-science-interview-questions",
    alt: "Data Science",
  },
  {
    title: "Digital Marketing",
    description: "SEO, Google Ads, Social Media Marketing, and Analytics.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp",
    url: "/interview-questions/digital-marketing-interview-questions",
    alt: "Digital Marketing",
  },
  {
    title: "AWS & DevOps",
    description: "Master cloud computing with AWS, Docker, Kubernetes.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp",
    url: "/interview-questions/aws-dev-interview-questions",
    alt: "AWS & DevOps",
  },
  {
    title: "BIM",
    description: "Learn 3D modeling and construction management tools.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp",
    url: "/interview-questions/bim-interview-questions",
    alt: "BIM",
  },
  {
    title: "Software Testing",
    description: "Manual & Automation Testing, Selenium, JIRA, API Testing.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/software_tools.webp",
    url: "/interview-questions/software-testing-interview-questions",
    alt: "Software Testing",
  },
  {
    title: "VLSI Design",
    description: "Learn ASIC, FPGA, and semiconductor design methodologies.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/VLSI.webp",
    url: "/interview-questions/vlsi-interview-questions",
    alt: "VLSI Design",
  },
  {
    title: "SAP FICO",
    description: "Master SAP Finance & Controlling for business applications.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/sap.webp",
    url: "/interview-questions/sap-interview-questions",
    alt: "SAP FICO",
  },
  {
    title: "Salesforce CRM",
    description: "Become a Salesforce admin & developer with Apex & LWC.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/salesforce.webp",
    url: "/interview-questions/salseforce-interview-questions",
    alt: "Salesforce CRM",
  },
  {
    title: "Medical Coding",
    description: "ICD-10, CPT, HCPCS coding for healthcare industry.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/medical_coding.webp",
    url: "/interview-questions/medical-coding-interview-questions",
    alt: "Multimedia",
  },
  {
    title: "Multimedia",
    description: "Learn graphic design, 3D animation, and video editing.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/multimedia.webp",
    url: "/interview-questions/multimedia-interview-questions",
    alt: "Full Stack Python",
  },
  {
    title: "Advanced Excel",
    description: "Master Excel formulas, Pivot Tables, Macros, and VBA.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/excel_data.webp",
    url: "/interview-questions/advanced-excel-interview-questions",
    alt: "Advanced Excel",
  },
  {
    title: "AutoCAD",
    description:
      "Master 2D drafting and 3D modeling for architecture, engineering.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/auto_cad.webp",
    url: "/interview-questions/auto-cad-interview-questions",
    alt: "AutoCAD",
  },
  {
    title: "Revit MEP",
    description:
      "Master BIM for architectural, structural, and MEP design and documentation.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp",
    url: "/interview-questions/revit-interview-questions",
    alt: "Revit MEP",
  },
  {
    title: "Data Analytics",
    description:
      "Data insights through analysis & visualization, Analyze data for key findings.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_analytics.webp",
    url: "/interview-questions/data-analytics-interview-questions",
    alt: "Data Analytics",
  },
  {
    title: "SAP MM",
    description:
      "SAP MM  is a module in SAP ERP that handles procurement, inventory management...",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/sap.webp",
    url: "/interview-questions/sap-mm-interview-questions",
    alt: "SAP MM",
  },
  {
    title: "Cyber Security",
    description:
      "Cyber security refers to the practice of protecting systems, networks.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/shield.webp",
    url: "/interview-questions/cyber-security-interview-questions",
    alt: "Cyber Security",
  },
  {
    title: "Generative AI",
    description:
      "Generative AI refers to algorithms that can create new content such as text, images, audio.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/ai.webp",
    url: "/interview-questions/generative-ai-interview-questions",
    alt: "Generative AI",
  },
  {
    title: "Business Analytics",
    description:
      "Business analytics is the process of using data, statistical analysis...",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/chart.webp",
    url: "/interview-questions/business-analytics-interview-questions",
    alt: "Business Analytics",
  },
  {
    title: "BFSI Interview Prep",
    description:
      "Learn Key Concepts of Banking, Securities, Mutual Funds, & Digital Banking",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/banking-service.webp",
    url: "/interview-questions/banking-financial-services-and-insurance-interview-questions",
    alt: "BFSI Course",
  },
  { 
    title: "PMP Interview Prep",
    description:
      "Master common PMP interview questions & ace your next project management role.",
    buttonText: "Read More",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/pmp/project-management.webp",
    url: "/interview-questions/project-management-program-interview-questions",
    alt: "BFSI Course",
  }
];

export default function Interviewquestions() {
  return (
    <>
      <div className="main_container">
        <div className="flex justify-center items-center w-full">
          <div className="relative w-fit flex flex-col ">
            <div className="mt-5 font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
              <h1 className="text-[#2A619D]">Interview</h1>
              <h1 className="">&nbsp;Questions</h1>
            </div>
            <svg
              className="mt-5 absolute top-8  w-full h-auto "
              viewBox="0 0 110 12"
            >
              <path
                d="M0 10 Q80 -2 190 27"
                stroke="orangered"
                strokeWidth="0.4"
                fill="transparent"
                strokeLinecap="square"
              />
            </svg>
          </div>
        </div>

        <div className="w-full pb-12 pt-12">
          <div className=" px-6 sm:px-10 md:px-4 lg:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 2xl:gap-8 3xl:gap-14 2xl:px-24 3xl:px-36">
            {courses.map((course, index) => (
              <div
                key={index}
                className="bg-[#DFF6F4] h-56 md:h-60 2xl:h-64 3xl:h-72 rounded-lg shadow-lg p-2 text-center cursor-pointer hover:scale-105 transition flex flex-col"
              >
                <div className="h-2/5 flex items-center justify-center">
                  <div className=" p-3 md:p-4 h-20 w-20 md:h-[72px] md:w-[72px] lg:h-20 lg:w-20 3xl:h-[86px] 3xl:w-[86px] mx-auto flex items-center justify-center bg-white rounded-full text-3xl">
                    <Image
                        src={course.icon}
                        alt={course.alt}
                        width={60}
                        height={10}
                      />
                  </div>
                </div>

                <div className=" h-3/5 p-1.5 3xl:py-1 w-full flex justify-center items-center">
                  <div className="bg-white h-full w-full text-left p-3 flex-grow flex flex-col justify-between">
                    <div className="flex flex-col justify-between 3xl:gap-y-1.5">
                      <h3 className="text-sm lg:text-base xl:text-lg 3xl:text-xl font-bold text-blue-950">
                        {course.title}
                      </h3>
                      <div className="text-gray-500 text-[10px] 3xl:text-[0.9rem]">
                        {course.description}
                      </div>
                    </div>
                    <Link
                      href={course.url}
                      className="p-1.5 px-4 border text-sm border-red-400 text-[#FE543D] rounded-lg hover:bg-red-100 self-start"
                    >
                      {course.buttonText}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
