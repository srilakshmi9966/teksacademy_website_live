"use client";

import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MobileOtpField } from "@/app/components/OtpVerification";
import { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { BRANCH_OPTIONS } from "@/app/utils/branches";

const contact_person_img = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/contact_person_img.webp";

const Contactus = () => {
  const pushBack = () => {
    router.back();
  };
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    course: "",
    branch: "",
    course_branch: "",
    source: "Request Demo - Website",
  });
  const [error, setError] = useState({});
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  useEffect(() => {
    setFormData((prev) => ({ ...prev }));
  }, []);
  // name
  const handleChange = (event) => {
    const { value, name } = event.target;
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
  // const handleSubmit = async (event) => {
  //   event.preventDefault();
  //   if (!formData.name.trim()) {
  //     setError((prev) => ({
  //       ...prev,
  //       name: "Please Enter the Name",
  //     }));
  //     return;
  //   } else if (/\d/.test(formData.name)) {
  //     setError((prev) => ({
  //       ...prev,
  //       name: "Name should not contain Numbers",
  //     }));
  //     return;
  //   } else if (formData.name.trim().length <= 3) {
  //     setError((prev) => ({
  //       ...prev,
  //       name: "Name must be atleast 3 characters",
  //     }));
  //     return;
  //   }
  //   //

  //   if (!formData.email.trim()) {
  //     setError((prev) => ({
  //       ...prev,
  //       email: "Enter the EmailID",
  //     }));
  //     return;
  //   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
  //     setError((prev) => ({
  //       ...prev,
  //       email: "Enter the valid emailID",
  //     }));
  //     return;
  //   }
  //   if (!formData.number.trim()) {
  //     setError((prev) => ({
  //       ...prev,
  //       number: "Please enter your mobile number"
  //     }));
  //     return;
  //   } else if (!/^\d+$/.test(formData.number)) {
  //     setError((prev) => ({
  //       ...prev,
  //       number: "Only numbers are allowed"
  //     }));
  //     return;
  //   } else if (formData.number.length !== 10) {
  //     setError((prev) => ({
  //       ...prev,
  //       number: "Mobile number must be 10 digits"
  //     }));
  //     return;
  //   }
  //   if (!formData.course.trim()) {
  //     setError((prev) => ({
  //       ...prev,
  //       course: " Please Enter the Course",
  //     }));
  //     return;
  //   } else if (/\d/.test(formData.course)) {
  //     setError((prev) => ({
  //       ...prev,
  //       course: "Enter valid Course",
  //     }));
  //     return;
  //   }
  //   // if (!formData.city.trim()) {
  //   //     setError((prev) => ({
  //   //         ...prev,
  //   //         city: "Please Enter the City"
  //   //     }));
  //   //     return;
  //   // }
  //   // else if(/\d/.test(formData.city)){
  //   //     setError((prev)=>({
  //   //         ...prev,
  //   //         city:"Enter valid City"
  //   //     }));
  //   //     return;
  //   // }
  //   // API
  //   try {
  //     const API_URL = process.env.NEXT_PUBLIC_API_URL;
  //     const { data, status } = await axios.post(
  //       `${API_URL}/lead/create`,
  //       formData
  //     );

  //     if (status === 201) {
  //       setFormData({
  //         name: "",
  //         number: "",
  //         email: "",
  //         course: "",
  //         branch: "",
  //         city: "",
  //         source: "scformdata",
  //       });
  //       router.push("/thankyou");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     alert("Form submitted Failed!");
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, number, course, branch } = formData;


    const errorMessages = {
      name: !name.trim() ? "Please Enter the Name" : /\d/.test(name) ? "Name should not contain numbers" : name.trim().length <= 3 ? "Name must be at least 3 characters" : "",
      email: !email.trim() ? "Enter the EmailID" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter the valid emailID" : "",
      number: !/^\d{10}$/.test(number) ? "Enter the valid Mobile Number" : "",
      course: !course.trim() ? "Please Enter the Course" : /\d/.test(course) ? "Enter valid Course" : "",
      branch: !branch.trim() ? "Please Select a Branch" : "",
    };
    const hasError = Object.entries(errorMessages).find(([key, message]) => message !== "");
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
        course_branch: formData.branch
      };
      const { status } = await axios.post(`${API_URL}/lead/create`, payloadData);
      if (status === 201) {
        setFormData({ name: '', number: '', email: '', course: '', branch: '', course_branch: '', source: 'Request Demo - Website' });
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
    <div className="main_container py-6 2xl:py-14 3xl:py-16">
      <div className="w-full xl:w-[80%] 2xl:w-[64%] 3xl:w-[56%] mx-auto grid grid-cols-11 lg:grid-cols-10 xl:grid-cols-10">
        <div className="col-span-11 lg:col-span-5 xl:col-span-5 w-full px-2 sm:px-4 2xl:px-6 lg:px-0 flex justify-center items-center">
          <form onSubmit={handleSubmit} className="border p-6 w-full rounded-lg">
            <div className=" h-full flex flex-col justify-around">
              <div className="text-[#FE543D] text-2xl font-semibold text-start">
                Book A Free Demo
              </div>
              <div className="text-[12px] pb-2">
                Your Email Address will not be Published. Required fields are
                marked as *
              </div>
              {/* first name */}
              <div className="w-full relative mt-4">
                <input
                  id="name"
                  type="text"
                  name="name"
                  className={`border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <label
                  htmlFor="name"
                  className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                >
                  First Name <span className="text-red-600 text-md">*</span>
                </label>
                <div className="text-red-600 min-h-4 text-xs">
                  {error?.name ? error?.name : null}
                </div>
              </div>
              {/* email */}
              <div className="w-full relative mt-2">
                <input
                  id="email"
                  type="email"
                  name="email"
                  className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                />
                <label
                  htmlFor="email"
                  className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                >
                  Email <span className="text-red-600 text-md">*</span>
                </label>
                <div className="text-red-600 min-h-4 text-xs">
                  {error.email != " " && error.email}
                </div>
              </div>
              {/* phone number */}
              {/* <div className="w-full relative mt-2">
                <input
                  id="number"
                  type="tel"
                  name="number"
                  className={`border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                  placeholder=" Enter your mobile number"
                  value={formData.number}
                  onInput={(e) => {
                    const inputValue = e.target.value;

                    // If input has non-digit characters
                    if (/[^0-9]/.test(inputValue)) {
                      setError(prev => ({
                        ...prev,
                        number: "Only numbers are allowed"
                      }));
                    } else {
                      setError(prev => ({
                        ...prev,
                        number: ""
                      }));
                    }

                    // Strip all non-numeric characters
                    e.target.value = inputValue.replace(/[^0-9]/g, '');

                    // Sync with formData
                    setFormData(prev => ({
                      ...prev,
                      number: e.target.value
                    }));
                  }}
                  inputMode="numeric"
                  pattern="\d*"
                  maxLength={10}
                />
                <label className="absolute left-2.5 -top-2.5 bg-white text-xs font-medium">
                  Mobile No <span className='text-red-600'>*</span>
                </label>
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

              {/* course */}
              <div className="w-full relative mt-2">
                <input
                  id="course"
                  type="text"
                  name="course"
                  className={`border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                  placeholder="Enter course name"
                  value={formData.course}
                  onChange={handleChange}
                />
                <label
                  htmlFor="coure"
                  className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                >
                  Course <span className="text-red-600 text-md">*</span>
                </label>
                <div className="text-red-600 min-h-4 text-xs">
                  {error.course != " " && error.course}
                </div>
              </div>
              <div className="w-full relative mt-2">
                <select
                  id="branch"
                  name="branch"
                  className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer"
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
                  className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                >
                  Branch <span className="text-red-600 text-md">*</span>
                </label>
                <div className="text-red-600 min-h-4 text-xs">
                  {error.branch != " " && error.branch}
                </div>
              </div>
              {/* city */}
              {/* <div className="w-full relative mt-2">
                        <input
                            id="city"
                            type="text"
                            name="city"
                            className={`border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}

                            placeholder="Enter City Name"

                            value={formData.city}
                            onChange={handleChange}
                        />
                        <label
                            htmlFor="city"
                            className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                        >
                            City <span className='text-red-600 text-md'>*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs">{error.city != ' ' && error.city}</div>
                    </div> */}
              <div className="flex justify-center">
                <button
                  onClick={handleSubmit}
                  type="submit"
                  className={`w-[93%] cursor-pointer bg-[#FE543D] text-white py-3 rounded-lg shadow transition`}
                >
                  Submit
                </button>
              </div>
            </div>
          </form>
        </div>
        <div className="col-span-11 2xl:ml-14 p-10 lg:p-0 lg:ml-6 lg:col-span-5 xl:col-span-5 h-full flex justify-between items-center">
          <Image width={400} height={100}
            className="rounded-lg h-auto  w-full lg:h-[460px] xl:h-[460px] 2xl:h-[460px] 3xl:h-[520px] 4xl:h-[580px] border-[#FE543D] border-solid border"
            src={contact_person_img}
            alt="contact us person image"
          />
        </div>
      </div>
    </div>
    </>
  );
};
export default Contactus;

