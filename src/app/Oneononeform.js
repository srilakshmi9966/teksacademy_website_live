"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { MobileOtpField } from "./components/OtpVerification";
import { toast, Toaster } from "react-hot-toast";
import { BRANCH_OPTIONS } from "@/app/utils/branches"; // ✅ added import

const Career = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    course: "",
    branch: "",           // ✅ added branch
    course_branch: "",    // ✅ added course_branch (mapped to branch)
    source: "Career Guidance",
  });
  const [error, setError] = useState({});
  const [scrollY, setScrollY] = useState(0);

  // Reset form & OTP when modal closes
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        name: "",
        number: "",
        email: "",
        course: "",
        branch: "",
        course_branch: "",
        source: "Career Guidance",
      });
      setError({});
      setIsOtpVerified(false); // also reset OTP verified flag
    }
  }, [isOpen]);

  // Scroll lock logic
  useEffect(() => {
    if (isOpen) {
      setScrollY(window.scrollY);
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.documentElement.classList.add("modal-open");
    } else {
      document.documentElement.classList.remove("modal-open");
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
    }
    return () => {
      document.documentElement.classList.remove("modal-open");
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [isOpen, scrollY]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setError((prev) => ({ ...prev, [name]: "" }));

    if (name === "number") {
      const numericValue = value.replace(/\D/g, "");
      if (value !== numericValue && value !== "") {
        setError((prev) => ({ ...prev, number: "Only numbers are allowed" }));
      } else {
        setError((prev) => ({ ...prev, number: "" }));
      }
      if (numericValue.length <= 10) {
        setFormData((prev) => ({ ...prev, [name]: numericValue }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      // If branch is updated, also update course_branch automatically
      if (name === "branch") {
        setFormData((prev) => ({ ...prev, course_branch: value }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, number, course, branch } = formData; // ✅ include branch

    const errorMessages = {
      name: !name.trim()
        ? "Please enter your name"
        : /\d/.test(name)
        ? "Name should not contain numbers"
        : name.trim().length < 3
        ? "Name must be at least 3 characters"
        : "",
      email: !email.trim()
        ? "Please enter your Email ID"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? "Please enter a valid Email ID"
        : "",
      number: !/^\d{10}$/.test(number)
        ? "Please enter a valid 10-digit mobile number"
        : "",
      course: !course.trim()
        ? "Please enter the Course"
        : /\d/.test(course)
        ? "Course name should not contain numbers"
        : "",
      branch: !branch.trim() ? "Please select a branch" : "", // ✅ branch validation
    };

    setError(errorMessages);

    const hasErrors = Object.values(errorMessages).some((msg) => msg !== "");
    if (hasErrors) return;

    if (!isOtpVerified) {
      toast.error("Please verify OTP");
      return;
    }

    // Prepare payload – ensure course_branch matches selected branch
    const payload = {
      ...formData,
      course_branch: formData.branch,
    };

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      const { status } = await axios.post(`${API_URL}/lead/create`, payload);

      if (status === 201) {
        setFormData({
          name: "",
          number: "",
          email: "",
          course: "",
          branch: "",
          course_branch: "",
          source: "Career Guidance",
        });
        setIsOtpVerified(false);
        onClose();
        router.push("/thankyou");
      }
    } catch (apiError) {
      console.error("Form submission failed:", apiError);
      toast.error("Form submission failed! Please try again.");
    }
  };

  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={false}
        containerStyle={{ zIndex: 999999 }}
        toastOptions={{
          duration: 5000,
          style: { borderRadius: "8px", fontSize: "14px", padding: "10px 14px" },
          success: { style: { background: "#22c55e", color: "#fff" } },
          error: { style: { background: "#ef4444", color: "#fff" } },
        }}
      />
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-10 backdrop-blur-sm px-4">
        <div
          className="bg-white rounded-lg max-w-md shadow-xl relative flex flex-col items-center justify-center text-center p-4 sm:p-6 w-[90%] lg:w-[360px] xl:w-[380px]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl font-bold"
            aria-label="Close modal"
          >
            &times;
          </button>

          <h2 className="text-[17px] md:text-xl font-semibold mb-6 text-[#2a619d] flex justify-center items-center">
            Book 1:1 Career Guidance
          </h2>

          <form onSubmit={handleSubmit} className="w-full">
            <div className="space-y-2 lg:space-y-2">
              <div className="flex space-x-2">
                <div className="w-full relative">
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className="border shadow-sm text-black bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <label
                    htmlFor="name"
                    className="text-[0.7rem] 3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                  >
                    Name <span className="text-red-600 text-md">*</span>
                  </label>
                  <div className="text-red-600 min-h-4 text-left text-xs ml-3">
                    {error.name && error.name}
                  </div>
                </div>
              </div>

              <div className="w-full relative">
                <input
                  id="email"
                  type="email"
                  name="email"
                  className="border shadow-sm text-black bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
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
                <div className="text-red-600 min-h-4 text-left text-xs ml-3">
                  {error.email && error.email}
                </div>
              </div>

              {/* Mobile with OTP */}
              <MobileOtpField
                value={formData.number}
                onChange={(e) => {
                  handleChange(e);
                  setIsOtpVerified(false);
                }}
                onVerified={setIsOtpVerified}
                error={error.number}
              />

              {/* Branch selection - added */}
              <div className="w-full relative mt-3">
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
                <div className="text-red-600 min-h-4 text-xs ml-3">{error.branch}</div>
              </div>

              {/* Course field */}
              <div className="w-full relative mt-4">
                <input
                  id="course"
                  type="text"
                  name="course"
                  className="border shadow-sm text-black bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:border-transparent transition-all peer placeholder-[#6C727F]"
                  placeholder="Enter your course"
                  value={formData.course}
                  onChange={handleChange}
                />
                <label
                  htmlFor="course"
                  className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                >
                  Course <span className="text-red-600 text-md">*</span>
                </label>
                <div className="text-red-600 min-h-4 text-xs text-left ml-3">
                  {error.course}
                </div>
              </div>
            </div>

            <div className="mt-0 flex justify-center pb-2 pt-2">
              <button
                type="submit"
                className="w-full cursor-pointer text-base 3xl:text-xl bg-[#FE543D] text-white py-3 3xl:py-3 lg:py-2 rounded-lg shadow transition hover:bg-[#e04a36]"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Career;