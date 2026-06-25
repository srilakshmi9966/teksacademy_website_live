'use client';
import axios from "axios";
import Link from "next/link";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { MobileOtpField } from "@/app/components/OtpVerification";
import { useEffect, useState } from "react";
import Image from "next/image";
import { toast, Toaster } from "react-hot-toast"; 
import { BRANCH_OPTIONS } from "@/app/utils/branches";
const woman_wth_laptop = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/woman_wth_laptop.webp'

const paradata = [
  { id: 1, name: "Full-Stack-python", title: "Looking To Master Full Stack Python Development?", des: " Our comprehensive Full Stack Python course at TEKS Academy equips you with front-end, back-end, and database skills needed to build real-world applications. Whether you're aiming for a software developer role or looking to upskill, our Python-focused curriculum covers everything from Flask and Django to REST APIs and DevOps basics. Connect with us today to get course details, syllabus insights, and career guidance. Take the first step towards becoming a professional Full Stack Python Developer in Hyderabad with expert mentorship and job support." },
  { id: 2, name: "Full-Stack-Java", title: "Accelerate Your Career With Our Full Stack Java Developer Course In Hyderabad", des: "This program covers Java programming, Spring Boot, Angular, MySQL, and cloud deployment. Whether you’re a beginner or a working professional, our Full Stack Java course offers hands-on experience with real projects. Get in touch to learn about batch schedules, fees, and placement support. TEKS Academy ensures you gain practical development skills to build dynamic applications from scratch. Join now and become industry-ready in Full Stack Java development." },
  { id: 3, name: "Data-Science", title: "Build A Successful Career In Data Science With TEKS Academy’s Industry-Aligned Course", des: " Learn Python, machine learning, data visualization, and real-time analytics tools to become a certified Data Scientist. Our Data Science training is designed to suit both beginners and professionals, with live projects and placement assistance. Contact us now to receive the full course brochure and see how we help students get placed in top MNCs. This is your opportunity to join the best Data Science course in Hyderabad and get job-ready fast." },
  { id: 4, name: "AWS-plus-Devops", title: "Master Cloud Infrastructure And Automation With Our AWS And DevOps Course In Hyderabad", des: "At TEKS Academy, you’ll learn EC2, S3, IAM, Jenkins, Docker, Kubernetes, Terraform, and more through hands-on labs. Designed for IT professionals aiming to become Cloud Engineers or DevOps Specialists, our program includes certification prep and placement guidance. Fill out the contact form to get detailed curriculum information and next batch schedules. Upskill with one of Hyderabad’s most trusted AWS & DevOps training programs." },
  { id: 5, name: "Digital-Marketing", title: "Learn Digital Marketing From Industry Experts In Hyderabad", des: " TEKS Academy offers an advanced course covering SEO, Google Ads, social media marketing, email campaigns, analytics, and more. Whether you're a student, entrepreneur, or jobseeker, our Digital Marketing course provides 100% practical training and real-time projects. Contact us today to get complete course details, trainer profiles, and placement track record. Start building a high-demand career in digital marketing with us!" },
  { id: 6, name: "Data-Analyst-Course", title: "Kickstart Your Analytics Career With Our Data Analyst Course In Hyderabad", des: " At TEKS Academy, you’ll learn Excel, SQL, Power BI, Tableau, and Python for data handling, reporting, and business intelligence. The course is designed for beginners and professionals aiming to land roles as data analysts in top companies. Submit your details now to get course fees, batch timings, and placement insights. Learn from certified trainers and build a job-ready portfolio with our hands-on Data Analyst training program." },
  { id: 7, name: "Sales-Force-Course", title: "Step Into The CRM World With Our Salesforce Course In Hyderabad", des: "TEKS Academy offers training in Salesforce Admin, Development, Lightning, and real-time project handling to prepare you for Salesforce certification and career opportunities. Whether you’re switching careers or upgrading your skills, our course ensures in-depth knowledge with practical exposure. Fill out the form to get complete course details, including duration, modules, and placement help. Learn Salesforce with one of the top-rated training institutes in Hyderabad." },
  { id: 8, name: "BIM-Course", title: "Advance Your Construction And Design Skills With Our BIM (Building Information Modelling) Course In Hyderabad", des: "Learn Revit Architecture, MEP, Navisworks, and real-time BIM coordination with hands-on labs at TEKS Academy. Ideal for civil engineers, architects, and designers, this course covers 3D modelling and project execution aligned with industry standards. Contact us now to receive the BIM course curriculum, trainer details, and project examples. Join today to become a certified BIM professional with practical expertise." },
  { id: 9, name: "SAP-Fico-Course", title: "Master Enterprise Finance Systems With Our SAP FICO Course In Hyderabad", des: " TEKS Academy’s training includes SAP financial accounting, controlling, configuration, and real-time integration scenarios. This course is tailored for finance professionals, accountants, and ERP aspirants who want to work in top SAP-implementing companies. Reach out now for the course syllabus, fee structure, and career support options. With expert trainers and hands-on labs, become SAP FICO certified and job ready." },
  { id: 10, name: "Medical-Coding-Course", title: "Launch your healthcare career with our Medical Coding course in Hyderabad.", des: " TEKS Academy offers CPC-focused training on ICD-10, CPT, HCPCS, and anatomy basics to prepare you for AAPC certification. This course is ideal for life science graduates and freshers aiming to join the healthcare documentation field. Submit your details to get full course info, certification guidance, and placement details. Join our Medical Coding program and get trained by experienced professionals in the field." },
  { id: 11, name: "Testing-Tools-Course", title: "Looking To Jumpstart Your Career In Software Testing?", des: " Get in touch with Teks Academy today to learn more about our comprehensive Testing Tools Course. Whether you're a beginner or have some experience, our expert trainers will guide you through the latest testing techniques and tools used in the industry. Fill out the form, and our team will contact you with course details, batch timings, and career opportunities. Let’s shape your future in quality assurance. Start your journey today—connect with us now!" },
  { id: 12, name: "VLSI-Course", title: "Interested In VLSI Design And Development? ", des: "Teks Academy is here to help you step into the world of Very-Large-Scale Integration with expert-led training and practical learning modules. Use the contact form to get personalized course information, upcoming batch schedules, and enrollment assistance. Whether you’re a student or a working professional, we’ll support your career growth in semiconductor technology. Reach out now and get ready to explore a promising future in VLSI with Teks Academy!" },
  { id: 13, name: "Multimedia-Course", title: "Want To Build A Career In Multimedia, Design, Or Animation?", des: "Contact Teks Academy to learn about our Multimedia Course, designed to make you job-ready in visual design, editing, and creative tools. Our trainers help you master industry-relevant software and techniques. Fill in your details, and our support team will reach out with course info, fees, and upcoming batch dates. Start creating your future in digital media today—reach out to us now!" },
  { id: 14, name: "Advanced-Excel", title: "Ready To Upgrade Your Excel Skills For Better Job Opportunities?", des: " Contact Teks Academy for details about our Advanced Excel Course, ideal for professionals across industries. Our hands-on training covers formulas, dashboards, data analysis, and automation. Submit your contact information, and we’ll get in touch with course schedules, pricing, and learning outcomes. Let us help you master Excel for real-world business tasks. Contact us now and take the first step toward boosting your productivity." },
  { id: 15, name: "Autocad-Course", title: "Step Into The World Of Design With Teks Academy’s AutoCAD Course!", des: " Whether you're from civil, mechanical, or architectural fields, we’ll equip you with the skills to use AutoCAD professionally. Fill in your contact details to receive course info, schedules, and fee structures. Our expert faculty and real-time project experience will prepare you for top industry roles. Take the first step toward your CAD design career—reach out to us today!" },
  { id: 16, name: "Revit-MEP-Course", title: "Looking To Specialize In Building Design Systems?", des: " Our Revit MEP Course is the perfect fit for engineers and architects aiming to master MEP modeling. Contact Teks Academy for detailed guidance on course structure, class schedules, and certifications. With hands-on training and industry insights, we’ll help you become proficient in Revit MEP tools. Fill out the form, and our team will assist you shortly. Begin your journey in modern building design—connect with us today!" },
  { id: 17, name: "Business-Analyst", title: "Planning A Career As A Business Analyst?", des: " Teks Academy offers a practical, industry-aligned course to help you succeed in the field. Contact us to learn about the syllabus, placement support, and live project training. Whether you come from a technical or non-technical background, our program equips you with the skills to analyze data and make informed business decisions. Submit your contact details, and our team will guide you further. Take your first step toward a rewarding business career today!" },
  { id: 18, name: "Sap-MM%20", title: "Aspiring To Work With SAP Materials Management?", des: " Get in touch with Teks Academy to learn how our SAP MM Course can prepare you for roles in procurement, inventory, and supply chain. Our hands-on training and experienced faculty ensure you're ready for the real-world SAP environment. Fill in your contact information to receive course details, fee structure, and timing options. Start your journey toward becoming an SAP professional—reach out to us now!" },
  { id: 19, name: "Cybersecurity", title: "Want To Build A Career In Cybersecurity?", des: " Teks Academy offers a complete course to help you gain practical skills in ethical hacking, network security, and risk management. Fill out the contact form to speak with our advisors and learn about our hands-on training approach, placement assistance, and certification options. With increasing demand for security experts, this is your chance to join a growing industry. Connect with us today and secure your future in cybersecurity!" },
  { id: 20, name: "Generative-AI", title: "Interested In Mastering Generative AI?", des: " Contact Teks Academy to learn more about our in-depth course covering tools like ChatGPT, DALL·E, and other cutting-edge AI technologies. Whether you're a tech enthusiast, developer, or professional looking to upskill, our expert-led training will guide you through real-world applications and hands-on projects. Fill out the contact form, and our team will reach out with course details, schedules, and enrollment guidance. Be part of the AI revolution—connect with us today to shape your future in Generative AI!" },

]


const RequestCall = () => {
  const router = useRouter();
  const [course, setCourse] = useState('');
 const [isOtpVerified, setIsOtpVerified] = useState(false);  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    course: '',
    branch: '',
    course_branch: '',
    source: 'Request Callback—Website'
  });
  const [error, setError] = useState({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const courseParam = params.get("course") || '';
    setCourse(courseParam);
    setFormData(prev => ({
      ...prev,
      course: courseParam
    }));

    // Add conditional meta robots tag
    const metaTag = document.createElement('meta');
    metaTag.name = 'robots';
    metaTag.content = window.location.search ? 'noindex, follow' : 'index, follow';
    document.head.appendChild(metaTag);

    return () => {
      document.head.removeChild(metaTag);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError(prev => ({ ...prev, [name]: "" }));
    if (name === "number" && value.length > 10) return;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, number, branch } = formData;

    const errorMessages = {
      name: !name.trim()
        ? "Please Enter the Name"
        : /\d/.test(name)
          ? "Name should not contain numbers"
          : name.trim().length <= 3
            ? "Name must be at least 3 characters"
            : "",
      email: !email.trim()
        ? "Enter the EmailID"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ? "Enter the valid emailID"
          : "",
      number: !/^\d{10}$/.test(number) ? "Enter the valid Mobile Number" : "",
      branch: !branch.trim() ? "Please Select a Branch" : ""
    };

    const hasError = Object.entries(errorMessages).find(([_, msg]) => msg !== "");
    if (hasError) {
      const [field, msg] = hasError;
      setError(prev => ({ ...prev, [field]: msg }));
      return;
    }
    if (!isOtpVerified) {
    toast.error("Please verify OTP");
    return;
  }


    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      const payloadData = {
        ...formData,
        course_branch: formData.branch
      };
      const { status } = await axios.post(`${API_URL}/lead/create`, payloadData);
      if (status === 201) {
        setFormData({
          name: '',
          number: '',
          email: '',
          course: '',
          branch: '',
          course_branch: '',
          source: 'Request Callback—Website'
        });
        router.push('/thankyou');
      }
    } catch (error) {
      console.error(error);
      alert("Form submission failed!");
    }
  };

  return (
    <>
    
  <Toaster
  position="top-right"
  reverseOrder={false}
  containerStyle={{
    zIndex: 999999, // ✅ this actually works
  }}
  toastOptions={{
    duration: 5000,
    style: {
      borderRadius: "8px",
      fontSize: "14px",
      padding: "10px 14px",
    },
    success: {
      style: {
        background: "#22c55e",
        color: "#fff",
      },
    },
    error: {
      style: {
        background: "#ef4444",
        color: "#fff",
      },
    },
  }}
/>
      <Head>
        <link rel="canonical" href="https://teksacademy.com/forms/request-call-back" />
      </Head>

      <div className="flex justify-center pt-7 pb-7 xl:gap-x-16 lg:gap-x-10 lg:p-6 xl:p-6">
        <form onSubmit={handleSubmit} className="border rounded-lg 3xl:w-[23%] 2xl:w-[23%] xl:w-[35%] lg:w-[70%] md:w-[74%] sm:w-[80%] xs:w-[90%]">
          <div className="text-start font-semibold 2xl:pt-4 xl:p-3 xs:pt-3 xs:text-[18px] md:text-[20px]">Book A Free Demo </div>
          <div className="text-[12px] pb-2 pl-5 pr-3">Your Email Address Will not be Published. Required fields are marked as *</div>
          <div className="space-y-3 3xl:space-y-4 lg:space-y-2 p-5">
            {/* Name */}
            <div className="w-full relative">
              <input
                id="name"
                type="text"
                name="name"
                className="border text-[0.8rem] 3xl:text-[1rem] shadow-sm text-[#6C727F] bg-white w-full rounded-lg p-3 focus:ring-blue-400 outline-none focus:ring-2 transition-all peer placeholder-[#6C727F]"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
              <label className="text-[0.7rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs">Name <span className="text-red-600">*</span></label>
              <div className="text-red-600 min-h-4 text-xs ml-3">{error.name}</div>
            </div>

            {/* Email */}
            <div className="w-full relative">
              <input
                id="email"
                type="email"
                name="email"
                className="border shadow-sm 3xl:text-[1rem] text-[#6C727F] bg-white w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 transition-all peer placeholder-[#6C727F]"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
              />
              <label className="text-[0.7rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs">Email <span className="text-red-600">*</span></label>
              <div className="text-red-600 min-h-4 text-xs ml-3">{error.email}</div>
            </div>

            {/* Mobile Number */}
            {/* <div className="w-full relative">
              <input
                id="number"
                type="tel"
                name="number"
                className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 transition-all peer placeholder-[#6C727F]"
                placeholder="Enter your mobile number"
                value={formData.number}
                onInput={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  if (/[^0-9]/.test(e.target.value)) {
                    setError(prev => ({ ...prev, number: "Only numbers are allowed" }));
                  } else {
                    setError(prev => ({ ...prev, number: "" }));
                  }
                  e.target.value = val;
                  setFormData(prev => ({ ...prev, number: val }));
                }}
                inputMode="numeric"
                pattern="\d*"
                maxLength={10}
              />
              <label className="absolute left-2.5 -top-2.5 bg-white text-xs font-medium">Mobile No <span className="text-red-600">*</span></label>
              <div className="text-red-600 min-h-4 text-xs ml-3">{error.number}</div>
            </div> */}

            {/* mobile start */}
            <MobileOtpField
              value={formData.number}
              onChange={(e) => {
                handleChange(e);
                setIsOtpVerified(false);
              }}
              onVerified={setIsOtpVerified}
              error={error.number}
            />
            {/* mobile end */}

            {/* Course */}
            <div className="w-full relative mt-2">
              <input
                id="course"
                type="text"
                name="course"
                className={`border shadow-sm text-black ${course !== '' ? 'cursor-not-allowed bg-gray-50' : ''} w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 transition-all peer placeholder-[#6C727F]`}
                placeholder={course === '' ? 'Enter course name' : ''}
                value={course === '' ? formData.course : course.replace(/-/g, ' ')}
                onChange={handleChange}
                disabled={course !== ''}
              />
              <label className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs">Course <span className="text-red-600">*</span></label>
              <div className="text-red-600 min-h-4 text-xs ml-3">{error.course}</div>
            </div>
            <div className="w-full relative mt-2">
              <select
                id="branch"
                name="branch"
                className="border shadow-sm 3xl:text-[1rem] text-[#6C727F] bg-white w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 transition-all peer"
                value={formData.branch}
                onChange={handleChange}
              >
                <option value="">Select a Branch</option>
                {BRANCH_OPTIONS.map((branch) => (
                  <option key={branch.value} value={branch.value}>
                    {branch.label}
                  </option>
                ))}
              </select>
              <label className="text-[0.7rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs">Branch <span className="text-red-600">*</span></label>
              <div className="text-red-600 min-h-4 text-xs ml-3">{error.branch}</div>
            </div>
          </div>
          <div className="mt-0 flex justify-center pb-6">
            <button
              type="submit"
              className="w-[89%] cursor-pointer text-base 3xl:text-xl bg-[#FE543D] text-white py-3 3xl:py-4 lg:py-2 rounded-lg shadow transition"
            >
              Request Call Back
            </button>
          </div>
        </form>
        <div className="2xl:w-[35%] xl:w-[35%] lg:w-[80%] p-10 lg:p-0 lg:ml-4 flex items-center xs:hidden lg:block">
          <Image
            width={400}
            height={100}
            className="w-full h-auto 3xl:h-[480px] xl:h-[480px] xl:w-[350px] lg:w-[330px] lg:h-[460px] 3xl:w-auto rounded-lg border-[#FE543D] border"
            src={woman_wth_laptop}
            alt="request call back woman"
          />
        </div>
      </div>
      <div className="section">
        <ul>
          <li>
            <div>
              {paradata.map((content) =>
              (
                formData.course == content.name && <div key={content.id} className="main_container pt-10 pb-10">
                  <h1 className="text-center  text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] mb-4 font-medium ">{content.title}</h1>

                  <div className="text-justify  3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    {content.des}
                  </div>
                </div>
              )
              )}
            </div>
          </li>
        </ul>
      </div>
    </>
  );
};

export default RequestCall;

