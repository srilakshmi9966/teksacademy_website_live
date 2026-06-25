
'use client'
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import React from 'react';
import { MobileOtpField } from "../components/OtpVerification"; 
import Image from 'next/image';
import { useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast"; 
import { BRANCH_OPTIONS } from "../utils/branches";

const courseform = ({ course }) => {
    const router = useRouter();
    const [formData, setFormData] = useState({ name: '', email: '', number: '', course: '', branch: '', course_branch: '', source: 'Website' })
    const [showPopup, setShowPopup] = useState(false);
     const [isOtpVerified, setIsOtpVerified] = useState(false);  
    const [error, setError] = useState({});
    useEffect(() => {
        setFormData(prev => ({ ...prev, course: course }));
    }, [course]);
    // name
    const handleChange = (e) => {
        const { value, name } = e.target;
        setError((prev) => ({
            ...prev,
            [name]: ""
        }))
        if (name === "number" && value.length > 10) {
            return;
        }
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }
    
    const formSubmit = async (e) => {
        e.preventDefault();
        const { name, email, number, branch } = formData;


        const errorMessages = {
            name: !name.trim() ? "Please Enter the Name" : /\d/.test(name) ? "Name should not contain numbers" : name.trim().length <= 3 ? "Name must be at least 3 characters" : "",
            email: !email.trim() ? "Enter the EmailID" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter the valid emailID" : "",
            number: !/^\d{10}$/.test(number) ? "Enter the valid Mobile Number" : "",
            branch: !branch.trim() ? "Please Select a Branch" : "",
        }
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
                setFormData({ name: '', number: '', email: '', course: '', branch: '', course_branch: '', source: 'Website' });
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

            <form className="bg-white" onSubmit={formSubmit}>
                <div className=" p-4 border">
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
                            First Name <span className='text-red-600 text-md'>*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs ml-3">{error.name != ' ' && error.name}</div>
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
                            Email<span className='text-red-600 text-md'>*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs ml-3">{error.email != ' ' && error.email}</div>
                    </div>
                    {/* phone number */}
                    {/* <div className="w-full relative mt-4">
                        <input
                            id="number"
                            type="tel"
                            name="number"
                            className={`border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                            placeholder="Enter your mobile number"
                            value={formData.number}
                            onChange={handleChange}
                        />
                        <label
                            htmlFor="mobile-number"
                            className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                        >
                            Mobile No <span className='text-red-600 text-md'>*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs ml-3">{error.number != ' ' && error.number}</div>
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
                            id="first-name"
                            type="text"
                            name="firstName"
                            className={`border shadow-sm text-[#111111] bg-white w-full rounded-lg px-3.5 py-3 text-sm cursor-not-allowed focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}

                            placeholder="Enter course name"
                          value={(course || '').replace(/-/g, ' ')}

                            disabled
                            onChange={handleChange}
                        />
                        <label
                            htmlFor="first-name"
                            className="text-xs text-black font-medium  px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                        >
                            Course <span className='text-red-600 text-md'>*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs ml-3">{error.course != ' ' && error.course}</div>
                    </div>
                    {/* branch dropdown */}
                    <div className="w-full relative mt-4">
                        <select
                            id="branch"
                            name="branch"
                            value={formData.branch}
                            onChange={handleChange}
                            className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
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
                            Branch <span className='text-red-600 text-md'>*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs ml-3">{error.branch && error.branch}</div>
                    </div>
                    <div className='flex justify-center'>
                        <button onClick={formSubmit} type="submit" className={`w-[100%] cursor-pointer bg-[#FE543D] text-white py-3 rounded-lg shadow transition`}>
                            Submit
                        </button>
                    </div>
                </div>
            </form>
            {showPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white w-[50%] p-6  shadow-lg text-center relative">
                        <button
                            className="absolute top-2 right-2 text-gray-500 text-xl"
                            onClick={() => setShowPopup(false)}
                        >
                        </button>
                        <Thankyou setShowPopup={setShowPopup} />
                    </div>
                </div>
            )}
        </>
    )
}
export default courseform;

