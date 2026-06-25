'use client'
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { MobileOtpField } from "../components/OtpVerification"; 
import { toast, Toaster } from "react-hot-toast";
import { BRANCH_OPTIONS } from "../utils/branches"; 


const Supportform = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    course: '',
    branch: '',
    course_branch: '',
    issue: '',
    source: 'enquiryform'
  });
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState({});
   const [isOtpVerified, setIsOtpVerified] = useState(false);  

  useEffect(() => {
    setFormData(prev => ({ ...prev }));
  }, []);

  // handleChange moved outside formSubmit
  const handleChange = (e) => {
    const { name, value } = e.target;
    setError(prev => ({ ...prev, [name]: '' }));

    if (name === 'number' && value.length > 10) return;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formSubmit = async (e) => {
    e.preventDefault();
    const { name, email, number, course, branch, issue } = formData;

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
      number: !number.trim()
        ? "Please enter your mobile number"
        : !/^\d+$/.test(number)
          ? "Only numbers are allowed"
          : number.length !== 10
            ? "Mobile number must be 10 digits"
            : "",
      course: !course.trim()
        ? "Please Enter the Course"
        : /\d/.test(course)
          ? "Enter valid Course"
          : "",
      branch: !branch.trim()
        ? "Please Select a Branch"
        : "",
      issue: !issue.trim()
        ? "Please Enter Issue"
        : ""
    };

    const hasError = Object.entries(errorMessages).find(([_, msg]) => msg !== "");
    if (hasError) {
      const [field, message] = hasError;
      setError(prev => ({ ...prev, [field]: message }));
      return;
    }
if (!isOtpVerified) {
    toast.error("Please verify OTP");
    return;
  }

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      const { status } = await axios.post(`${API_URL}/lead/create`, {
        ...formData,
        course_branch: formData.branch
      });
      if (status === 201) {
        setFormData({
          name: '',
          email: '',
          number: '',
          course: '',
          branch: '',
          issue: '',
          source: 'enquiryform'
        });
        router.push('/thankyou');
      }
    } catch (err) {
      console.error(err);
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
      <form onSubmit={formSubmit} className="border p-4 rounded-lg bg-white">
        <div className="space-y-3 ">
          {/* name */}
          <div className="w-full relative mt-4">
            <input
              id="name"
              type="text"
              name="name"
              className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
            <label
              htmlFor="name"
              className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
            >
              First Name <span className='text-red-600 text-md'>*</span>
            </label>
            <div className="text-red-600 min-h-4 text-xs ml-3">{error.name}</div>
          </div>

          {/* email */}
          <div className="w-full relative mt-4">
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
              Email <span className='text-red-600 text-md'>*</span>
            </label>
            <div className="text-red-600 min-h-4 text-xs ml-3">{error.email}</div>
          </div>

          {/* number */}
          {/* <div className="w-full relative mt-4">
            <input
              id="number"
              type="tel"
              name="number"
              className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
              placeholder="Enter your mobile number"
              value={formData.number}
              onInput={(e) => {
                const inputValue = e.target.value;
                if (/[^0-9]/.test(inputValue)) {
                  setError(prev => ({ ...prev, number: "Only numbers are allowed" }));
                } else {
                  setError(prev => ({ ...prev, number: "" }));
                }
                e.target.value = inputValue.replace(/[^0-9]/g, '');
                setFormData(prev => ({ ...prev, number: e.target.value }));
              }}
              inputMode="numeric"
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
          <div className="w-full relative mt-4">
            <input
              id="course"
              type="text"
              name="course"
              className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
              placeholder="Enter course name"
              value={formData.course}
              onChange={handleChange}
            />
            <label
              htmlFor="course"
              className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
            >
              Course <span className='text-red-600 text-md'>*</span>
            </label>
            <div className="text-red-600 min-h-4 text-xs ml-3">{error.course}</div>
          </div>

          {/* branch */}
          <div className="w-full relative">
            <select
              id="branch"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer"
            >
              <option value="">Select a Branch</option>
              {BRANCH_OPTIONS.map((branch) => (
                <option key={branch.value} value={branch.value}>
                  {branch.label}
                </option>
              ))}
            </select>
            <label htmlFor="branch" className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white">
              Branch <span className="text-red-600">*</span>
            </label>
            <div className="text-red-600 min-h-4 text-xs ml-3">{error.branch && error.branch}</div>
          </div>

          {/* issue */}
          <div className="w-full relative mt-4">
            <textarea
              id="issue"
              rows="3"
              name="issue"
              className="border max-h-32 overflow-y-auto resize-none shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
              placeholder="Describe your issue"
              value={formData.issue}
              onChange={handleChange}
            />
            <label
              htmlFor="issue"
              className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
            >
              Issue <span className='text-red-600 text-md'>*</span>
            </label>
            <div className="text-red-600 min-h-4 text-xs ml-3">{error.issue}</div>
          </div>
        </div>

        <div className="flex justify-center mt-4">
          <button
            type="submit"
            className="w-full cursor-pointer bg-[#FE543D] text-white py-3 rounded-lg shadow transition"
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
};

export default Supportform;
