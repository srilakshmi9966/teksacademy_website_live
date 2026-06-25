"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { MobileOtpField } from "@/app/components/OtpVerification";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast";
import { BRANCH_OPTIONS } from "@/app/utils/branches";
const woman = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/woman.webp";
const main =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contactusimg/main_girl.webp";

const syllabusForm = () => {
  const router = useRouter();
  const [course, setCourse] = useState("");
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    branch: "",
    course_branch: "",
    city: "",
    course: "",
    source: "Download Syllabus—Website",
  });
  useEffect(() => {
    if (router) {
      const params = new URLSearchParams(window.location.search);
      setCourse(params.get("course") || "No course selected");
    }
  }, [router]);
  useEffect(() => {
    setFormData((prev) => ({ ...prev, course }));
  }, [course]);

  const [error, setError] = useState({});
  const handleChange = (ele) => {
    const { value, name } = ele.target;
    setError((prev) => ({
      ...prev,
      [name]: "",
    }));
    if (name === "number" && value.length > 10) {
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // const formSubmit = async (event) => {
  //   event.preventDefault();
  //   //name
  //   if (!formData.name.trim()) {
  //     setError((prev) => ({
  //       ...prev,
  //       name: "Enter the Name",
  //     }));
  //     return;
  //   } else if (/\d/.test(formData.name)) {
  //     setError((prev) => ({
  //       ...prev,
  //       name: "Name does not contain Numbers",
  //     }));
  //     return;
  //   } else if (formData.name.trim().length < 3) {
  //     setError((prev) => ({
  //       ...prev,
  //       name: "Name must be atleast 3 characters",
  //     }));
  //   }
  //   //
  //   //email
  //   if (!formData.email.trim()) {
  //     setError((prev) => ({
  //       ...prev,
  //       email: "Enter the EmailID",
  //     }));
  //     return;
  //   }
  //   //number
  //   if (!/^\d{10}$/.test(formData.number)) {
  //     setError((prev) => ({
  //       ...prev,
  //       number: "Enter the valid Mobile Number",
  //     }));
  //     return;
  //   }
  //   //city
  //   if (!formData.city.trim()) {
  //     setError((prev) => ({
  //       ...prev,
  //       city: "Please Enter the City"
  //     }))
  //     return;
  //   }
  //   else if (/\d/.test(formData.city)) {
  //     setError((prev) => ({
  //       ...prev,
  //       city: "Enter valid City"
  //     }))
  //     return;
  //   }
  //   //course
  //   // if (!formData.course.trim()) {
  //   //   setError((prev) => ({
  //   //     ...prev,
  //   //     course: "Please Enter the Course"
  //   //   }))
  //   //   return;
  //   // }
  //   // else if (/\d/.test(formData.course)) {
  //   //   setError((prev) => ({
  //   //     ...prev,
  //   //     course: "Enter valid Course"
  //   //   }))
  //   //   return;
  //   // }
  //   try {
  //     const API_URL = process.env.NEXT_PUBLIC_API_URL;
  //     const { data, status } = await axios.post(
  //       `${API_URL}/lead/create`,
  //       formData
  //     );

  //     // console.log('1')

  //     if (status === 201) {

  //       setFormData({
  //         name: "",
  //         number: "",
  //         email: "",
  //         course: "",
  //         branch: "",
  //         city: "",
  //         source: "formData",
  //       });
  //       let downloadUrl = null;
  //       // You might not need this if course is reliable
  //       // console.log('3')
  //       // console.log(formData)
  //       if (formData.course.includes('Full-Stack-python')) {https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Data+Analytics+Syllabus+(1).pdf
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Full+Stack+Python+Syllabus..pdf';
  //       } else if (formData.course.includes('Full-Stack-Java')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Full+Stack+Java+Syllubus.pdf';
  //       } else if (formData.course.includes('Digital-Marketing')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Digital+Marketing.pdf';
  //       } else if (formData.course.includes('Data-Science')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Data+Science+Syllabus.pdf';
  //       } else if (formData.course.includes('SAP-Fico-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/SAP+FICO+Syllabus.pdf';
  //       }
  //       else if (formData.course.includes('AWS-plus-Devops')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Teks+AWS+%26+DevOps+Syllabus+-+QR+(1).pdf';
  //       } else if (formData.course.includes('Testing-Tools-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/TESTING+Tools.pdf';
  //       } else if (formData.course.includes(' BIM-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/BIM+(REVIT+CIVIL%2C+REVIT+MEP+%26+NAVIS+WORKS).pdf';
  //       } else if (formData.course.includes('Sales-Force-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Salesforce.pdf';
  //       } else if (formData.course.includes('BIM-Course')) {
  //         // Set the course name to the ebcourse property
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/BIM+(REVIT+CIVIL%2C+REVIT+MEP+%26+NAVIS+WORKS).pdf'
  //         // window.location.href = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/BIM+(REVIT+CIVIL%2C+REVIT+MEP+%26+NAVIS+WORKS).pdf'
  //       } else if (formData.course.includes('Revit-MEP-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/REVIT+MEP+(MECHANICAL+%26+ELECTRICAL).pdf';
  //       } else if (formData.course.includes('Autocad-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/AUTOCAD.pdf';
  //       } else if (formData.course.includes('Advanced-Excel')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Advanced+Excel.pdf';
  //       } else if (formData.course.includes('Data-Analyst-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Data+Analytics+Syllabus+(1).pdf';
  //       } else if (formData.course.includes('Medical-Coding-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Medical+Coding+(1).pdf';
  //       } else if (formData.course.includes('Multimedia-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Multimedia.pdf';
  //       } else if (formData.course.includes('VLSI-Course')) {
  //         downloadUrl = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/VLSI+Design+Verification+IE+P+1.pdf';
  //       }
  //       // console.log('4')
  //       // console.log(downloadUrl,'dsfkj')
  //       if (downloadUrl) {
  //         // console.log('5')
  //         const link = document.createElement("a");
  //         link.href = downloadUrl;
  //         link.target='_blank'
  //         // console.log('51')
  //         link.download = `${formData?.course}.pdf`;
  //         document.body.appendChild(link);
  //         link.click();

  //         document.body.removeChild(link);
  //         // console.log('53')

  //         // console.log('54')
  //       }
  //       // router.push('/thankyou');
  //       // console.log('6')
  //     }
  //     // console.log('7')
  //   }
  //   catch (error) {
  //     // console.error(error)
  //     alert("Form submitted Failed!")
  //   };
  // }
  const formSubmit = async (e) => {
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
      branch: !branch.trim() ? "Please Select a Branch" : "",
    };
    const hasError = Object.entries(errorMessages).find(
      ([key, message]) => message !== "",
    );
    if (hasError) {
      const [fie, message] = hasError;
      setError((prev) => ({ ...prev, [fie]: message }));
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
        course_branch: formData.branch,
      };
      const { status } = await axios.post(`${API_URL}/lead/create`, payloadData);
      if (status === 201) {
        setFormData({
          name: "",
          number: "",
          email: "",
          course: "",
          branch: "",
          course_branch: "",
          // issue: "",
          source: "Download Syllabus—Website",
        });
        let downloadUrl = null;
        if (formData.course.includes("Full-Stack-python")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Full+Stack+Python+Syllabus.pdf";
        } else if (formData.course.includes("Full-Stack-Java")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Full+Stack+Java+Syllubus.pdf";
        } else if (formData.course.includes("Digital-Marketing")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Digital+Marketing.pdf";
        } else if (formData.course.includes("Data-Science")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Data+Science+Syllabus.pdf";
        } else if (formData.course.includes("SAP-Fico-Course")) {
          downloadUrl =
            "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/syllabus/sapfico.pdf";
        } else if (formData.course.includes("AWS-plus-Devops")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Teks+AWS+%26+DevOps+Syllabus+-+QR+(1).pdf";
        } else if (formData.course.includes("Testing-Tools-Course")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/TESTING+Tools.pdf";
        } else if (formData.course.includes(" BIM-Course")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/bim).pdf";
        } else if (formData.course.includes("Sales-Force-Course")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Salesforce.pdf";
        } else if (formData.course.includes("BIM-Course")) {
          // Set the course name to the ebcourse property
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/bim.pdf";
          // window.location.href = 'https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/BIM+(REVIT+CIVIL%2C+REVIT+MEP+%26+NAVIS+WORKS).pdf'
        } else if (formData.course.includes("Sap-MM")) {
          downloadUrl =
            "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/syllabus/sapmm.pdf";
        } else if (formData.course.includes("Revit-MEP-Course")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/REVIT+MEP+(MECHANICAL+%26+ELECTRICAL).pdf";
        } else if (formData.course.includes("Autocad-Course")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/AUTOCAD.pdf";
        } else if (formData.course.includes("Advanced-Excel")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/advancedexcel.pdf";
        } else if (formData.course.includes("Data-Analytics")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Data+Analytics+Syllabus+(1).pdf";
        } else if (formData.course.includes("Medical-Coding-Course")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/medicalcoding.pdf";
        } else if (formData.course.includes("Multimedia-Course")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/Multimedia.pdf";
        } else if (formData.course.includes("VLSI-Course")) {
          downloadUrl =
            "https://teksacademy.s3.ap-south-1.amazonaws.com/studentManagement/download-syllabus/vlsi.pdf";
        }

        if (downloadUrl) {
          window.open(downloadUrl, "_blank");
        }
        router.push("/thankyou");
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
      <div className="flex justify-center pt-7 pb-7 xl:gap-x-16 lg:gap-x-10  lg:p-6  xl:p-6">
        <form
          onSubmit={formSubmit}
          className=" border rounded-lg 3xl:w-[25%] 2xl:w-[23%]  xl:w-[35%] lg:w-[70%] md:w-[74%] sm:w-[80%] xs:w-[90%]"
        >
          <div className="text-center font-semibold 2xl:pt-4 xl:p-3 xs:pt-3 xs:text-[18px] md:text-[20px]">
            Download the course syllabus
          </div>
          <div className="space-y-3 3xl:space-y-4 lg:space-y-2 p-5 ">
            <div className="flex space-x-2">
              <div className="w-full relative">
                <input
                  id="name"
                  type="text"
                  name="name"
                  className={`border text-[0.8rem] 3xl:text-[1rem] shadow-sm text-[#6C727F] bg-white w-full rounded-lg p-3 focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <label
                  htmlFor="first-name"
                  className="text-[0.7rem] 3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                >
                  Name <span className="text-red-600 text-md">*</span>
                </label>
                <div className="text-red-600 min-h-4 text-xs ml-3">
                  {error.name != " " && error.name}
                </div>
              </div>
            </div>
            <div className="w-full relative">
              <input
                id="email"
                type="email"
                name="email"
                className="border shadow-sm 3xl:text-[1rem] text-[#6C727F] bg-white w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
              />
              <label
                htmlFor="email"
                className="text-[0.7rem] 3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
              >
                Email <span className="text-red-600 text-md">*</span>
              </label>
              <div className="text-red-600 min-h-4 text-xs ml-3">
                {error.email != " " && error.email}
              </div>
            </div>
            {/* <div className="w-full relative">
              <input
                id="number"
                type="tel"
                name="number"
                className={`border shadow-sm 3xl:text-[1rem] text-[#6C727F] bg-white w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                placeholder="Enter your mobile number"
                value={formData.number}
                onChange={handleChange}
              />
              <label
                htmlFor="number"
                className="text-[0.7rem] 3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
              >
                Mobile No <span className="text-red-600 text-md">*</span>
              </label>
              <div className="text-red-600 min-h-4 text-xs ml-3">
                {error.number != " " && error.number}
              </div>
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

            <div className="w-full relative">
              <select
                id="branch"
                name="branch"
                className="border shadow-sm 3xl:text-[1rem] text-[#6C727F] bg-white w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer"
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
              <label
                htmlFor="branch"
                className="text-[0.7rem] 3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
              >
                Branch <span className="text-red-600 text-md">*</span>
              </label>
              <div className="text-red-600 min-h-4 text-xs ml-3">
                {error.branch != " " && error.branch}
              </div>
            </div>


            <div className="w-full relative">
              <input
                id="city"
                type="text"
                name="city"
                className={`border shadow-sm 3xl:text-[1rem] text-[#6C727F] bg-white w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                placeholder="Enter your city"
                value={formData.city}
                onChange={handleChange}
              />
              <label
                htmlFor="city"
                className="text-[0.7rem] 3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
              >
                City <span className="text-red-600 text-md">*</span>
              </label>
              <div className="text-red-600 min-h-4 text-xs ml-3">
                {error.city != " " && error.city}
              </div>
            </div>
            {/* course */}
            <div className="w-full relative">
              <input
                id="course"
                type="text"
                name="course"
                className={`border shadow-sm cursor-not-allowed text-black bg-gray-50 w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                placeholder="Enter course name"
                value={formData?.course}
                onChange={handleChange}
                disabled
              />
              <label
                htmlFor="course"
                className="text-[0.7rem]  3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400  truncate max-w-[calc(100%-18px)]"
              >
                Course <span className="text-red-600 text-md">*</span>
              </label>
              <div className="text-red-600 min-h-4 text-xs ml-3"></div>
            </div>
          </div>
          <div className="mt-0 flex justify-center pb-6">
            <button
              type="submit"
              className={`w-[89%] cursor-pointer text-base 3xl:text-xl bg-[#FE543D]  text-white py-3 3xl:py-4 lg:py-2 rounded-lg shadow transition`}
            >
              Download Syllabus
            </button>
          </div>
        </form>

        <div className="2xl:w-[35%] xl:w-[35%] lg:w-[80%] p-10 lg:p-0 lg:ml-4 flex  items-center xs:hidden lg:block">
          <img
            className="w-full h-auto 3xl:h-[530px]  2xl:h-[480px] xl:h-[540px] xl:w-[350px] lg:w-[350px] lg:h-[500px] 3xl:w-auto rounded-lg border-[#FE543D] border-solid border"
            src={main}
            alt="contact-us person image"
          />
        </div>
      </div>
    </>
  );
};
export default syllabusForm;

