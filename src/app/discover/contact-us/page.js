import Image from "next/image";
import Contactusform from "@/app/forms/Contactusform/page";
import { IoLocationSharp } from "react-icons/io5";
import { FaRegBuilding } from "react-icons/fa";
import { IoCallOutline, IoCall } from "react-icons/io5";
import Link from "next/link";
const main =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/main_girl.webp";
const subimg1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/subimg1.webp";

const branchImg2 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/ameerpet.webp";
const branchImg3 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/Hitec City 1.webp";
const branchImg4 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/Kukatpally 1.webp";
const branchImg5 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/dilsukh_nagar.webp";
const branchImg6 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/mehi.webp";
const branchImg7 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/Vizag.webp";
const branchImg8 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/bangalore_teks_academy.webp";
const branchImg1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/Secunderabad.webp";

const branches = [
  {
    id: 1,
    name: "Secunderabad",
    alt: "Secunderabad branch image",
    imageSrc: branchImg1,
    address:
      "H.no: 9-1-127/4, Flat No: 501 & 502, 5th Floor, Amsri Faust Building, S.D. Road, Secunderabad, Telangana 500025",
    mapLink: "https://maps.app.goo.gl/NHgBnjTc11wp2WUQ7",
    mobile: "92814 66365",
    url: "best-software-training-institute-secunderabad",
  },
  {
    id: 2,
    name: "Ameerpet",
    alt: "Ameerpet branch image",
    imageSrc: branchImg2,
    address:
      "Ground Floor (G2), Sree Swathi Anukar Building, Kumar Basti, 2nd besides of the Passport Office, AAA Mall Road, Ameerpet, Hyderabad, Telangana 500016",
    mapLink: "https://maps.app.goo.gl/DEJPLcRep2foBWXUA",
    mobile: "7815924610",
    url: "best-software-training-institute-ameerpet",
  },
  {
    id: 3,
    name: "Hitec City",
    alt: "Hitec City branch image",
    imageSrc: branchImg3,
    address:
      "Plot No. 30, 3rd Floor, Cyber Heights, H. No: 1, 99/64/30, Rohini Layout Rd, Madhapur, Hyderabad, Telangana 500018",
    mapLink: "https://maps.app.goo.gl/uDTBbgm23Meb4ZYTA",
    mobile: "78159 24622",
    url: "best-software-training-institute-hiteccity",
  },

  {
    id: 4,
    name: "Kukatpally",
    alt: "Kukatpally branch image",
    imageSrc: branchImg4,
    address:
      "2-22-293, Maruti Complex, Plot No 1, near KPHB Metro, Bhagya Nagar Colony, Kukatpally, Hyderabad, Telangana 500085",
    mapLink: "https://maps.app.goo.gl/rqc7zPPy5uFn718AA",
    mobile: "86884 08352",
    url: "best-software-training-institute-kukatpally",
  },
  {
    id: 5,
    name: "Dilsukhnagar",
    alt: "Dilsukhnagar branch image",
    imageSrc: branchImg5,
    address:
      "5th Floor, Padmavathi Complex, H.No. 16, 11-477/3/2/1, Dilsukh Nagar Main Rd, above Poornima Furnitures, opp. Pillar No 1521, Hyderabad, Telangana 500060",
    mapLink: "https://maps.app.goo.gl/Qmx1zFRAAQ8xRxq6A",
    mobile: "7815924700",
    url: "best-software-training-institute-dilsukhnagar",
  },
  {
    id: 6,
    name: "Mehdipatnam",
    alt: "Mehdipatnam branch image",
    imageSrc: branchImg6,
    address:
      "1st Floor, Safa Arcade, Asif Nagar, Mehdipatnam, Hyderabad, 500028",
    mapLink: "https://maps.app.goo.gl/xsxXrR3icySgjRer6",
    mobile: "98660 47567",
    url: "best-software-training-institute-mehdipatnam",
  },

  {
    id: 7,
    name: "Visakhapatnam",
    alt: "Visakhapatnam branch image",
    imageSrc: branchImg7,
    address:
      "2nd floor, Isnar Plaza, 47-14-18/8, Main Rd, Opp. HDFC Bank, Dwaraka Nagar, Visakhapatnam, Andhra Pradesh 530016",
    mapLink: "https://maps.app.goo.gl/KKTvLKe9hmEgBhtF8",
    mobile: "91333 08352",
    url: "best-software-training-institute-visakhapatnam",
  },
  {
    id: 8,
    name: "Bangalore",
    alt: "Bangalore branch image",
    imageSrc: branchImg8,
    address:
      " First floor, Udipi Vaibhav, Subbaiah Reddy Colony, Aswath Nagar, Marathahalli, Bengaluru, Karnataka 560037",
    mapLink: "https://maps.app.goo.gl/izVbbyxCUguL8HoC8",
    mobile: "70754 63275",
    url: "best-software-training-institute-bangalore",


  },
  {
    id: 9,
    name: "Salem",
    alt: "Salem branch image",
    imageSrc: branchImg2,
    address: "D. No B 26 Rajaji street Swarnapuri Salem -636004 Tamilnadu",
    mapLink: "https://maps.app.goo.gl/NtBxRhe4qP3c1LRX8",
    mobile: "97885 77788",
    url: "best-software-training-institute-salem",
  },
];

const courseData = {
  "Full-Stack-python": {
    heading: "Looking to master Full Stack Python development?",
    content:
      "Our comprehensive Full Stack Python course at TEKS Academy equips you with front-end, back-end, and database skills needed to build real-world applications. Whether you're aiming for a software developer role or looking to upskill, our Python-focused curriculum covers everything from Flask and Django to REST APIs and DevOps basics. Connect with us today to get course details, syllabus insights, and career guidance. Take the first step towards becoming a professional Full Stack Python Developer in Hyderabad with expert mentorship and job support.",
  },
  "Full-Stack-Java": {
    heading:
      "Accelerate your career with our Full Stack Java Developer course in Hyderabad.",
    content:
      "This program covers Java programming, Spring Boot, Angular, MySQL, and cloud deployment. Whether you’re a beginner or a working professional, our Full Stack Java course offers hands-on experience with real projects. Get in touch to learn about batch schedules, fees, and placement support. TEKS Academy ensures you gain practical development skills to build dynamic applications from scratch. Join now and become industry-ready in Full Stack Java development.",
  },
  "Data-Science": {
    heading:
      "Build a successful career in Data Science with TEKS Academy’s industry-aligned course.",
    content:
      "Learn Python, machine learning, data visualization, and real-time analytics tools to become a certified Data Scientist. Our Data Science training is designed to suit both beginners and professionals, with live projects and placement assistance. Contact us now to receive the full course brochure and see how we help students get placed in top MNCs. This is your opportunity to join the best Data Science course in Hyderabad and get job-ready fast.",
  },
  "AWS-plus-Devops": {
    heading:
      "Master cloud infrastructure and automation with our AWS and DevOps course in Hyderabad.",
    content:
      "At TEKS Academy, you’ll learn EC2, S3, IAM, Jenkins, Docker, Kubernetes, Terraform, and more through hands-on labs. Designed for IT professionals aiming to become Cloud Engineers or DevOps Specialists, our program includes certification prep and placement guidance. Fill out the contact form to get detailed curriculum information and next batch schedules. Upskill with one of Hyderabad’s most trusted AWS & DevOps training programs.",
  },
  "Digital-Marketing": {
    heading: "Learn Digital Marketing from industry experts in Hyderabad.",
    content:
      "TEKS Academy offers an advanced course covering SEO, Google Ads, social media marketing, email campaigns, analytics, and more. Whether you're a student, entrepreneur, or jobseeker, our Digital Marketing course provides 100% practical training and real-time projects. Contact us today to get complete course details, trainer profiles, and placement track record. Start building a high-demand career in digital marketing with us!",
  },
  "Data-Analytics": {
    heading:
      "Kickstart your analytics career with our Data Analyst course in Hyderabad.",
    content:
      "At TEKS Academy, you’ll learn Excel, SQL, Power BI, Tableau, and Python for data handling, reporting, and business intelligence. The course is designed for beginners and professionals aiming to land roles as data analysts in top companies. Submit your details now to get course fees, batch timings, and placement insights. Learn from certified trainers and build a job-ready portfolio with our hands-on Data Analyst training program.",
  },
  "Sales-Force-Course": {
    heading: "Step into the CRM world with our Salesforce course in Hyderabad.",
    content:
      "TEKS Academy offers training in Salesforce Admin, Development, Lightning, and real-time project handling to prepare you for Salesforce certification and career opportunities. Whether you’re switching careers or upgrading your skills, our course ensures in-depth knowledge with practical exposure. Fill out the form to get complete course details, including duration, modules, and placement help. Learn Salesforce with one of the top-rated training institutes in Hyderabad.",
  },
  "BIM-Course": {
    heading:
      "Advance your construction and design skills with our BIM (Building Information Modelling) course in Hyderabad.",
    content:
      "Learn Revit Architecture, MEP, Navisworks, and real-time BIM coordination with hands-on labs at TEKS Academy. Ideal for civil engineers, architects, and designers, this course covers 3D modelling and project execution aligned with industry standards. Contact us now to receive the BIM course curriculum, trainer details, and project examples. Join today to become a certified BIM professional with practical expertise.",
  },
  "SAP-Fico-Course": {
    heading:
      "Master enterprise finance systems with our SAP FICO course in Hyderabad.",
    content:
      "TEKS Academy’s training includes SAP financial accounting, controlling, configuration, and real-time integration scenarios. This course is tailored for finance professionals, accountants, and ERP aspirants who want to work in top SAP-implementing companies. Reach out now for the course syllabus, fee structure, and career support options. With expert trainers and hands-on labs, become SAP FICO certified and job ready.",
  },
  "Medical-Coding-Course": {
    heading:
      "Launch your healthcare career with our Medical Coding course in Hyderabad.",
    content:
      "TEKS Academy offers CPC-focused training on ICD-10, CPT, HCPCS, and anatomy basics to prepare you for AAPC certification. This course is ideal for life science graduates and freshers aiming to join the healthcare documentation field. Submit your details to get full course info, certification guidance, and placement details. Join our Medical Coding program and get trained by experienced professionals in the field.",
  },
  "Testing-Tools-Course": {
    heading: "Looking to jumpstart your career in software testing?",
    content:
      "Get in touch with Teks Academy today to learn more about our comprehensive Testing Tools Course. Whether you're a beginner or have some experience, our expert trainers will guide you through the latest testing techniques and tools used in the industry. Fill out the form, and our team will contact you with course details, batch timings, and career opportunities. Let’s shape your future in quality assurance. Start your journey today—connect with us now!",
  },
  "VLSI-Course": {
    heading: "Interested in VLSI design and development?",
    content:
      "Teks Academy is here to help you step into the world of Very-Large-Scale Integration with expert-led training and practical learning modules. Use the contact form to get personalized course information, upcoming batch schedules, and enrollment assistance. Whether you’re a student or a working professional, we’ll support your career growth in semiconductor technology. Reach out now and get ready to explore a promising future in VLSI with Teks Academy!",
  },
  "Multimedia-Course": {
    heading: "Want to build a career in multimedia, design, or animation?",
    content:
      "Contact Teks Academy to learn about our Multimedia Course, designed to make you job-ready in visual design, editing, and creative tools. Our trainers help you master industry-relevant software and techniques. Fill in your details, and our support team will reach out with course info, fees, and upcoming batch dates. Start creating your future in digital media today—reach out to us now!",
  },
  "Advanced-Excel": {
    heading: "Ready to upgrade your Excel skills for better job opportunities?",
    content:
      "Contact Teks Academy for details about our Advanced Excel Course, ideal for professionals across industries. Our hands-on training covers formulas, dashboards, data analysis, and automation. Submit your contact information, and we’ll get in touch with course schedules, pricing, and learning outcomes. Let us help you master Excel for real-world business tasks. Contact us now and take the first step toward boosting your productivity.",
  },
  "Autocad-Course": {
    heading:
      "Step into the world of design with Teks Academy’s AutoCAD Course!",
    content:
      "Whether you're from civil, mechanical, or architectural fields, we’ll equip you with the skills to use AutoCAD professionally. Fill in your contact details to receive course info, schedules, and fee structures. Our expert faculty and real-time project experience will prepare you for top industry roles. Take the first step toward your CAD design career—reach out to us today!",
  },
  "Revit-MEP-Course": {
    heading: "Looking to specialize in building design systems?",
    content:
      "Our Revit MEP Course is the perfect fit for engineers and architects aiming to master MEP modeling. Contact Teks Academy for detailed guidance on course structure, class schedules, and certifications. With hands-on training and industry insights, we’ll help you become proficient in Revit MEP tools. Fill out the form, and our team will assist you shortly. Begin your journey in modern building design—connect with us today!",
  },
  "Business-Analyst": {
    heading: "Planning a career as a Business Analyst?",
    content:
      "Teks Academy offers a practical, industry-aligned course to help you succeed in the field. Contact us to learn about the syllabus, placement support, and live project training. Whether you come from a technical or non-technical background, our program equips you with the skills to analyze data and make informed business decisions. Submit your contact details, and our team will guide you further. Take your first step toward a rewarding business career today!",
  },
  "Sap-MM": {
    heading: "Aspiring to work with SAP Materials Management (MM)?",
    content:
      "Get in touch with Teks Academy to learn how our SAP MM Course can prepare you for roles in procurement, inventory, and supply chain. Our hands-on training and experienced faculty ensure you're ready for the real-world SAP environment. Fill in your contact information to receive course details, fee structure, and timing options. Start your journey toward becoming an SAP professional—reach out to us now!",
  },
  Cybersecurity: {
    heading: "Want to build a career in Cybersecurity?",
    content:
      "Teks Academy offers a complete course to help you gain practical skills in ethical hacking, network security, and risk management. Fill out the contact form to speak with our advisors and learn about our hands-on training approach, placement assistance, and certification options. With increasing demand for security experts, this is your chance to join a growing industry. Connect with us today and secure your future in cybersecurity!",
  },
  "Generative-AI": {
    heading: "Interested in mastering Generative AI?",
    content:
      "Contact Teks Academy to learn more about our in-depth course covering tools like ChatGPT, DALL•E, and other cutting-edge AI technologies. Whether you're a tech enthusiast, developer, or professional looking to upskill, our expert-led training will guide you through real-world applications and hands-on projects. Fill out the contact form, and our team will reach out with course details, schedules, and enrollment guidance. Be part of the AI revolution—connect with us today to shape your future in Generative AI!",
  },
};

export const metadata = {
  title: "Contact Teks Academy - Software Training Experts",
  description:
    "Reach out to Teks Academy for training inquiries, admissions, or partnership opportunities.",
};
export default function Contactus({ searchParams }) {
  const course = searchParams?.course || null;

  return (
    <>
      <div className="main_container flex flex-col">
        <div className="flex flex-col gap-y-4">
          <div className="flex justify-center relative 3xl:text-[2.5rem] 2xl:text-[2rem] xl:text-[1.8rem] lg:text-[1.6rem] text-[1.4rem] font-bold text-center my-4">
            <div className="pb-5 flex justify-center items-center w-full">
              <div className="relative w-fit flex flex-col">
                <h1 className="mt-6 font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                  <span className="text-[#2A619D]">Contact</span>
                  <span> Us</span>
                </h1>
                <svg
                  className="mt-6 absolute top-10 w-full h-auto"
                  viewBox="0 0 110 12"
                >
                  <path
                    d="M0 10 Q80 -2 190 27"
                    stroke="orangered"
                    strokeWidth="1.03"
                    fill="transparent"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
            </div>
            <div className="flex justify-center items-center mt-2 py-1 lg:px-3 lg:py-[6px] cursor-pointer px-2 absolute right-0 bg-[#FE543D] text-[8px] md:text-[11px] 2xl:text-[13px] rounded-md text-white">
              <IoCallOutline />
              1800-120-4748
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            {/* ===== Left : Contact Form ===== */}
            <div className="flex justify-center lg:justify-start ">
              <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 border border-[#FE543D]">
                <Contactusform course={course} />
              </div>
            </div>

            {/* ===== Right : Image ===== */}
            <div className="flex justify-center h-full p-2 lg:justify-end">
              <Image
                src={main}
                alt="contact us right-side image"
                width={420}
                height={420}
                className="w-full  max-w-md lg:max-w-md h-auto rounded-xl border border-[#FE543D] "
                priority
              />
            </div>

          </div>


          {/* <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div 
            className="xs:col-span-12 md:col-span-11 2xl:w-[75%] 3xl:w-[90%] xs:w-[90%] lg:col-span-5 xl:col-span-5 2xl:col-span-7 w-full xs:pl-5 md:pl-10 lg:px-0 2xl:pl-36  flex">
              <Contactusform course={course} />
            </div>
            <div className="w-[98%] col-span-11 p-10 lg:p-0 lg:ml-4 2xl:ml-0 lg:col-span-5 xl:col-span-5 2xl:grid-cols-6 h-full flex justify-between  2xl:w-[75%] items-center">
              <Image
                width={400}
                height={100}
                className="w-full h-auto 3xl:h-[520px] xl:h-[560px] xl:w-full lg:h-[540px] 2xl:w-full lg:w-full 3xl:w-auto rounded-lg border-[#FE543D] border-solid border"
                src={main}
                alt="contact us right-side image"
              />
            </div>
          </div> */}
        </div>
      </div>

      <div className="section mt-6">
        <ul>
          <li>
            <div className="pb-10 pt-10">
              {course && courseData[course] && (
                <div className="flex justify-center items-center ">
                  <div className="  text-center">
                    <h2 className="text-center mb-4 text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium ">
                      {courseData.heading}
                    </h2>

                    <p className="text-justify   xs:pl-4 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                      {courseData.content}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </li>
        </ul>
      </div>
      <div className="">
        <div className="bg-[#17254E] w-full">
          <div className="text-[#FFFFFF] text-center text-3xl border-gray-400 pb-4 md:pb-6 xl:pb-8 ">
            <h2 className="font-light py-2">Location Details</h2>
          </div>
          <div className="main_container">
            <div className="text-white w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 px-6 md:px-16 lg:px-8 xl:px-0 gap-y-6 md:gap-y-8 lg:gap-10 xl:gap-8 2xl:gap-10">
              {branches.map((branch, index) => (
                <div
                  key={index}
                  className="bg-white h-[360px] 3xl:h-[400px] 3xl:pb-2 rounded-xl flex flex-col shadow-lg overflow-hidden"
                >
                  <Image
                    width={400}
                    height={95}
                    src={branch.imageSrc}
                    alt={branch.alt}
                    className="w-full h-44 xl:h-40 3xl:h-42 "
                  />
                  <div className="px-4 3xl:px-6 flex-grow py-3 flex flex-col justify-around">
                    <Link
                      href={`/branch/${branch.url}`}
                      className="flex items-center text-[#FE543D] text-xl 3xl:text-2xl font-semibold hover:underline"
                    >
                      <FaRegBuilding className="w-[22px] 3xl:w-7 3xl:h-5 scale-100 text-[#fe543d]" />
                      <div className="text-[#2a619d]" />
                      {branch.name}
                    </Link>
                    <p className="text-gray-600 text-[11px] 3xl:text-[14px] mt-2">
                      {branch.address}
                    </p>
                    <div className="mt-4 flex items-center justify-start gap-x-3">
                      <button className="flex justify-center items-center bg-white text-[#42445D] text-base 3xl:text-xl px-5 py-2 3xl:py-3 rounded-lg border border-gray-300 shadow-md transition w-[300px]">
                        <IoCall className="text-[#FE543D] text-xs 3xl:text-xl mr-2 " />
                        +91 {branch.mobile}
                      </button>
                      <Link
                        href={branch.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-[72px] 3xl:h-14 3xl:w-16 bg-sky-100 rounded-lg flex items-center justify-center"
                      >
                        <IoLocationSharp className="w-[22px] h-[35px] 3xl:w-7 3xl:h-9 md:w-5 md:h-7 scale-100 text-[#fe543d]" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};


