import Accordian from "@/app/components/Accordian";
import CourseDetails from "@/app/components/CourseDetails";
import Coursefee from "@/app/components/Coursefee";
import Coursepagebanner from "@/app/components/Coursepagebanner";
import Excel from "@/app/components/Excel";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";
import Partners from "@/app/components/Partners";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Successstories from "@/app/components/Successstories";
import Tshirtsection from "@/app/components/Tshirtsection";
import Ebook from "@/app/resources/ebook/page";
import Image from "next/image";
import Workingprofessinal from "@/app/components/Workingprofessional";
const aws1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/aws1.webp";
import { TiStar } from "react-icons/ti";

import Head from "next/head";
import Link from "next/link";
export const metadata = {
  title: "AWS & DevOps Training in Hyderabad | Best Certification Course",
  description:
    "Get the best AWS and DevOps training in Hyderabad with certification, hands-on labs, expert mentors, and job support. Join the top-rated AWS DevOps course today.",
};
export default function AwsDevops() {
  const awsMostSearched = [
    "AWS and DevOps Course Training Institute in Hyderabad",
    "Certified AWS Training Institute in Hyderabad",
    "AWS & DevOps Certification Training Institute in Hyderabad",
    "AWS & DevOps training",
    "aws certification course",
    "aws cloud computing courses",
    "devops course in hyderabad",
    "devops certification course",
    "aws online training",
    "aws course with placement",
    "devops course",
    "aws training",
    "devops training in hyderabad",
    "devops training",
    "AWS & DevOps training",
    "AWS & DevOps course",
    "aws course training",
    "devops course online",
    "aws cloud computing courses",
    "aws online training",
  ];
  const courseData = {
    Rating: "5.0",
    Reviews: "1691 Reviews",
    coursename: "AWS-plus-Devops",
    Development_Course:
      "AWS & DevOps Training in Hyderabad – Complete Course with Certification",
    Course_list: [
      "Learn AWS services like EC2, S3, Lambda and more",
      "Explore DevOps tools including Docker and Kubernetes",
      "Deploy scalable applications on AWS with real-world projects",
      "Work with microservices and serverless computing",
      "Get hands-on experience with live cloud environments",
      "Crack top job interviews with certification and career support",
    ],
  };
  const awsDevOpsFaq = [
    {
      title: "What is AWS & DevOps?",
      content:
        "AWS & DevOps is a combination of AWS services and DevOps practices that help businesses automate infrastructure management, improve software delivery speed, and enhance collaboration between development and operations teams. If you're looking for the best AWS & DevOps training in Hyderabad, enrolling in a structured course will provide hands-on experience with tools, join Teks Academy.",
    },
    {
      title: "What are the benefits of learning AWS & DevOps?",
      content:
        "Learning AWS & DevOps provides multiple benefits, including:\n\n· Faster software deployment\n· Automated infrastructure management\n· Enhanced scalability and security\n· High-paying job opportunities\n\nOur DevOps course in Hyderabad covers these benefits in detail, preparing you for a successful career.",
    },
    {
      title: "Which AWS certification is best for DevOps?",
      content:
        "The AWS Certified DevOps Engineer - Professional certification is the best for DevOps engineers. It validates expertise in CI/CD, monitoring, logging, security, and automation on AWS. Get expert training at the best AWS training institute in Hyderabad with placement assistance.",
    },
    {
      title: "What are the prerequisites for learning AWS & DevOps?",
      content:
        "To start with AWS & DevOps, it’s beneficial to have:\n\n· Basic Linux and scripting knowledge\n· Understanding of AWS services\n· Familiarity with DevOps tools like Jenkins, Docker, and Kubernetes\n\nOur AWS & DevOps training covers everything from basics to advanced concepts, making it the best choice for beginners.",
    },
    {
      title: "Which is the best AWS training institute near me?",
      content:
        "If you’re searching for an AWS training institute nearby, choose one that offers hands-on labs, real-world projects, and placement support. Our AWS training in Hyderabad provides industry-focused training to help you secure top IT jobs.",
    },
    {
      title: "How long does it take to learn AWS & DevOps?",
      content:
        "Learning AWS & DevOps typically takes 2-3 months for beginners and less for those with prior cloud experience. Our best AWS training in Hyderabad with placement offers an accelerated learning path to help you get job-ready.",
    },
    {
      title: "What is the average salary of an AWS & DevOps Engineer in India?",
      content:
        "The average salary of an AWS & DevOps Engineer in India is ₹8-15 LPA, with experienced professionals earning over ₹20 LPA. Upskill with the best AWS training institute in Hyderabad to secure high-paying roles.",
    },
    {
      title: "What is the difference between AWS and DevOps?",
      content:
        "AWS is a cloud computing platform that provides scalable infrastructure services, while DevOps is a software development methodology focusing on automation, collaboration, and continuous integration. Our DevOps with AWS training in Hyderabad helps you master both domains.",
    },
    {
      title: "Can I learn AWS & DevOps online?",
      content:
        "Yes! You can enroll in an AWS course online for flexible learning. We offer instructor-led DevOps training online, providing hands-on labs and real-world projects.",
    },
    {
      title: "What are the top AWS & DevOps tools?",
      content:
        "Some essential AWS & DevOps tools include:\n\n· AWS CodePipeline (CI/CD)\n· AWS CodeDeploy (Deployment automation)\n· AWS CloudFormation (Infrastructure as Code)\n· AWS Lambda (Serverless computing)\n\nEnroll in our AWS training in Hyderabad to gain hands-on experience with these tools.",
    },
    {
      title: "What is the best AWS certification course for freshers?",
      content:
        "For freshers, the best AWS certification course is the AWS Certified Solutions Architect - Associate as it provides fundamental cloud knowledge. Join our best AWS course to prepare effectively.",
    },
    {
      title: "What is the job demand for AWS & DevOps in Hyderabad?",
      content:
        "Hyderabad is a major IT hub with high demand for AWS & DevOps professionals. Top 10 AWS training institutes in Hyderabad offer placement-focused training to help candidates secure high-paying jobs.",
    },
    {
      title: "What is AWS Lambda, and why is it important in DevOps?",
      content:
        "AWS Lambda is a serverless compute service that automatically runs code in response to events. It eliminates infrastructure management, making it essential for DevOps automation. Learn about AWS Lambda in our AWS & DevOps training program.",
    },
    {
      title: "How do I prepare for AWS certification?",
      content:
        "Follow these steps to prepare for AWS certification:\n\n· Learn from structured AWS training courses\n· Practice hands-on labs and real-world projects\n· Take mock exams\n· Review AWS whitepapers\n\nOur AWS certification course in Hyderabad provides expert guidance and mock tests to help you succeed.",
    },
    {
      title: "What is Infrastructure as Code (IaC) in AWS & DevOps?",
      content:
        "Infrastructure as Code (IaC) automates infrastructure management using scripts and templates like AWS CloudFormation and Terraform. Our AWS & DevOps training covers IaC in detail, helping you master automation.",
    },
    {
      title: "Does AWS & DevOps require coding?",
      content:
        "Yes, AWS & DevOps requires basic coding knowledge, especially in Python, Shell scripting, and YAML for automation tasks.",
    },
    {
      title: "How do I get AWS & DevOps certification in Hyderabad?",
      content:
        "Follow these steps:\n\n1. Enroll in Teks Academy AWS Course.\n2. Complete hands-on projects and mock tests.\n3. Schedule your AWS certification exam at an authorized center.\n4. Pass the exam and earn your certification.",
    },
    {
      title: "Which companies hire AWS & DevOps professionals?",
      content:
        "Top companies like Amazon, TCS, Infosys, Accenture, Cognizant, and Wipro hire AWS & DevOps professionals.",
    },
    {
      title: "Why choose our AWS & DevOps training in Hyderabad?",
      content:
        "Hands-on training with real-world projects\n· Expert trainers with industry experience\n· Placement support with top IT companies\n· Flexible batch timings (Online & Classroom)\n· Certification preparation with mock exams",
    },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "AWS & DevOps Training in Hyderabad – Complete Course with Certification",
    description:
      "Get the best AWS and DevOps training in Hyderabad with certification, hands-on labs, expert mentors, and job support. Join the top-rated AWS DevOps course today.",

    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com/courses/best-awsplusdevops-course-training-institute",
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
      ratingValue: "5.0",
      reviewCount: "1691",
    },

    review: [
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Mohammed Bilal Farooqi",
        },
        reviewBody:
          "The AWS training was really helpful and practical. I learned a lot about cloud setup and managing different AWS services. Great learning experience with clear sessions and useful hands-on examples. Md Rahmath Sir’s AWS training was excellent and well-structured.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Apoorva Domakonda",
        },
        reviewBody:
          "I joined Teks Academy for the AWS and DevOps course after my graduation, and it has been a wonderful experience. The learning environment is supportive, sessions are well-structured, and Rahmath Sir explains concepts with real-time examples, making learning enjoyable and effective.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Banoth Shireesha",
        },
        reviewBody:
          "Learning AWS and DevOps under Rahmath Sir was an incredible journey. The focus on hands-on practice and industry-relevant projects boosted my confidence to work on real-time cloud projects and perform well in interviews.",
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
        <section className="section">
          <ul>
            {/* <li>
              <Partnershiptabs />
            </li>
            <li>
              <Tshirtsection />
            </li> */}
            {/* <li><Ebook course={'AWS & DevOps'} /></li> */}
            <li>
              {/* paragraph 1 */}
             <div className="main_container mx-auto flex flex-col items-center">
  <div className="p-6 w-full px-2 sm:px-4 md:px-3 lg:px-0 text-justify font-light text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">
    
    {/* Heading */}
    <h2 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] lg:pb-2 3xl:text-[2.5rem] font-medium text-left lg:text-center xs:pl-1 lg:pl-0">
      AWS & DevOps Course Overview
    </h2>

    {/* Content */}
    <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
      Our AWS & DevOps Training Course is designed to help learners build
      strong cloud expertise and industry-ready DevOps skills. This program
      covers the complete lifecycle of modern cloud operations — from
      deploying scalable applications on AWS to automating infrastructure
      using essential DevOps tools.
      You will gain hands-on experience with AWS services such as EC2, S3,
      IAM, VPC, and CI/CD pipelines, along with modern containerization and
      orchestration tools like
      <span className="text-blue-600 font-normal">
        <Link href="https://teksacademy.com/blogs/how-docker-kubernetes-make-devops-easier">
          {" "}Docker & Kubernetes
        </Link>
      </span>
      . This training is ideal for beginners, IT graduates, and working
      professionals looking to upskill or transition into cloud and DevOps
      roles.Recognized as one of the best AWS training programs in Hyderabad, this
      course emphasizes real-time labs, live projects, automation workflows,
      and expert mentorship. By the end of the program, you’ll be confident in
      managing cloud infrastructure, automating deployments, and applying
      DevOps culture in real-world production environments.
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
      Why We’re the Best for AWS & DevOps Training
    </h3>

    {/* Content */}
    <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
      Students trust our academy because we focus on creating real cloud
      professionals, not just teaching theory. Our DevOps and AWS training
      curriculum is aligned with current industry standards, covering cloud
      fundamentals, infrastructure automation,<span className="text-blue-600 font-normal">
        <Link href={"https://teksacademy.com/blogs/aws-devops-cost-performance-optimization"}>
          CI/CD pipelines,
        </Link>
      </span>
      containerization, monitoring, and real deployment practices. Our expert
      trainers come with deep industry experience, bringing real project
      scenarios into the classroom. They simplify complex concepts and offer
      personalized guidance, so every learner builds confidence at their own
      pace. The learning environment is supportive, interactive, and career
      focused. As a leading institute for DevOps training in Hyderabad, we also
      offer dedicated placement support  including resume building, mock
      interviews, and job assistance ensuring every student is job-ready and
      prepared for cloud engineering opportunities.
    </div>

    {/* Button */}
    <div className="w-full flex justify-start pl-1.5 2xl:pl-0">
      <Link
        href={`/discover/contact-us?course=${encodeURIComponent(
          courseData?.coursename || ""
        )}`}
      >
        <div className="2xl:px-1 mb-5 text-start lg:mt-4">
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

    {/* Heading */}
    <h3 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight md:pl-6 xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium lg:text-start xs:text-left xs:pl-4 lg:pl-0">
      Top Benefits of AWS & DevOps Training
    </h3>

    {/* Description */}
    <div className="text-justify xs:p-3 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
      Teks Academy - The software training institute in India, we successfully
      trained more than 300+ Batches with the guidance of 150+ expert trainees
      across various places and rated as the Top Digital Marketing Training
      Institute. Our course curriculum is designed as per the industry standards
      and requirement with practical knowledge on live projects. We strongly
      believe in practical learning over the theoretical.
    </div>

    {/* Highlights Title */}
    <div className="text-left lg:text-xl xs:pl-4 lg:pl-0 3xl:leading-9 font-medium md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
      Our Course Highlights:
    </div>

    {/* Bullet Points */}
    <div className="py-3">
      <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
        <TiStar className="text-md text-[#FE543D] mr-2" />
        High-demand career opportunities
      </span>

      <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
        <TiStar className="text-md text-[#FE543D] mr-2" />
        Excellent salary packages
      </span>

      <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
        <TiStar className="text-md text-[#FE543D] mr-2" />
        Strong hands-on practical skills
      </span>

      <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
        <TiStar className="text-md text-[#FE543D] mr-2" />
        Globally recognized certifications
      </span>

      <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
        <TiStar className="text-md text-[#FE543D] mr-2" />
        Easy transition into cloud careers
      </span>

      <span className="flex flex-row items-center xs:pl-3 3xl:leading-9 font-normal md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
        <TiStar className="text-md text-[#FE543D] mr-2" />
        Future-proof and stable job roles
      </span>
    </div>

    {/* Button */}
    <div className="w-full flex justify-center mt-8 xs:justify-start 2xl:pl-0">
      <Link
        href={`/forms/syllabus?course=${encodeURIComponent(
          courseData.coursename || ""
        )}`}
      >
        <div className="2xl:px-1 md:pl-6 lg:pl-0 sm:pl-4 xs:pl-4 mb-5 text-start">
          <button
            className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]
            2xl:h-9 2xl:w-[12rem] 2xl:text-[1rem]
            lg:w-[11rem] xl:w-[11rem]
            3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
            rounded-lg flex justify-center items-center font-normal"
          >
            Download&nbsp;Syllabus
          </button>
        </div>
      </Link>
    </div>
  </div>

  {/* Right Side Image */}
  <div className="lg:w-1/2 flex justify-center">
    <Image
      src={aws1}
      alt="Digital Marketing Career"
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
              <Coursefee
                courseName={courseData.coursename}
                cardSection={true}
              />
            </li>
            <li>
              <Accordian data={awsDevOpsFaq} />
            </li>
            <li>
              <MostSearchedTerms
                course="best-awsplusdevops-course-training-institute"
                terms={awsMostSearched}
              />
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
