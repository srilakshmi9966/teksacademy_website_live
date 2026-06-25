"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import { MobileOtpField } from "../components/OtpVerification";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast"; 
import { BRANCH_OPTIONS } from "../utils/branches";



const WebinarForm = ({ course }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", number: "", email: "", city: '', course: course, branch: '', course_branch: '', source: "218", });

  const [error, setError] = useState({});
  const [isOtpVerified, setIsOtpVerified] = useState(false);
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


  const formSubmit = async (e) => {
    e.preventDefault();
    const { name, email, number, city, branch } = formData;


    const errorMessages = {
      name: !name.trim() ? "Please Enter the Name" : /\d/.test(name) ? "Name should not contain numbers" : name.trim().length <= 3 ? "Name must be at least 3 characters" : "",
      email: !email.trim() ? "Enter the EmailID" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter the valid emailID" : "",
      number: !/^\d{10}$/.test(number) ? "Enter the valid Mobile Number" : "",
      city: !city.trim() ? "Please Enter the City" : /\d/.test(city) ? "Enter valid City" : "",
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
        setFormData({ name: '', number: '', email: '', course: '', city: '', branch: '', course_branch: '', source: '218' });
        router.push('/thankyou');
      }
    }
    catch (error) {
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
    <form onSubmit={formSubmit} className=" px-2">
      <div className="space-y-3 3xl:space-y-3">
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
              Name<span className="text-red-600 text-md">*</span>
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
            className={`border shadow-sm cursor-not-allowed disabled  text-black bg-gray-50 w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
            placeholder="Enter course name"
            value={formData?.course.replace(/-/g, ' ')}
            onChange={handleChange}
            disabled
          />
          <label
            htmlFor="course"
            className="text-[0.7rem]  3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400  truncate max-w-[calc(100%-18px)]"
          >
            Course <span className="text-red-600 text-md">*</span>
          </label>
          <div className="text-red-600 min-h-4 text-xs ml-3">
          </div>
        </div>
        {/* branch dropdown */}
        <div className="w-full relative">
          <select
            id="branch"
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className="border shadow-sm 3xl:text-[1rem] text-[#6C727F] bg-white w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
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
            {error.branch && error.branch}
          </div>
        </div>
      </div>
      <div className=" flex justify-center pb-4">
        <button
          type="submit"
          className={`w-full cursor-pointer  text-base 3xl:text-xl bg-[#FE543D]  text-white py-3 3xl:py-4 rounded-lg shadow transition`}
        >
          Enroll Now
        </button>
      </div>
    </form>
    </>
  );
};
export default WebinarForm;