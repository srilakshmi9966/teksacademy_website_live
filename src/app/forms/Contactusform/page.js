"use client"
import axios from "axios";
import { MobileOtpField } from "@/app/components/OtpVerification";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { BRANCH_OPTIONS } from "@/app/utils/branches";

const Contactus = ({ course }) => {
    const router = useRouter();

    const pushBack = () => {
        router.back();
    }
    const initialFormData = {
    }
    const allCourses = [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "Digital Marketing",
        "AWS DevOps",
        "BIM",
        "Software Testing",
        "VLSI Design",
        "SAP FICO",
        "Salesforce CRM",
        "Medical Coding",
        "Multimedia",
        "Advanced Excel",
        "AutoCAD",
        "Revit MEP",
        "Data Analytics"
    ];


    const [formData, setFormData] = useState({ name: '', email: '', number: '', course: '', city: '', branch: '', course_branch: '', source: 'Contact Us - Website' })
    const [showPopup, setShowPopup] = useState(false);
    const [error, setError] = useState({});
    const [isOtpVerified, setIsOtpVerified] = useState(false);
    const [filteredCourses, setFilteredCourses] = useState([]);

    useEffect(() => {
        // console.log(course)
        setFormData(prev => ({
            ...prev,
            course: course === null ? '' : course
        }));
    }, [course]);
    // name
    const handleChange = (event) => {
        const { value, name } = event.target;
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
        if (name === "course") {
            const inputValue = value.toLowerCase();
            const matches = allCourses.filter(course =>
                course.toLowerCase().includes(inputValue)
            );
            setFilteredCourses(matches);
        }

    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, number, course, city, branch } = formData;


        const errorMessages = {
            name: !name.trim() ? "Please Enter the Name" : /\d/.test(name) ? "Name should not contain numbers" : name.trim().length <= 3 ? "Name must be at least 3 characters" : "",
            email: !email.trim() ? "Enter the EmailID" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter the valid emailID" : "",
            number: !/^\d{10}$/.test(number) ? "Enter the valid Mobile Number" : "",
            course: !course.trim() ? "Please Enter the Course" : /\d/.test(course) ? "Enter valid Course" : "",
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
                setFormData({ name: '', number: '', email: '', course: '', city: '', branch: '', course_branch: '', source: 'Contact Us - Website' });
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
            <div>
                <form onSubmit={handleSubmit} className=" border rounded-lg" >
                    <div className="px-3">
                        <div className="text-[#FE543D] text-2xl xs:text-[17px]  lg:text-[20px] font-semibold pt-4 px-2 ">Ready to Get Started ?</div>
                        <div className="text-[12px] xs:text-[11px] pb-2 px-2 ">Your Email Address will not be Published. Required fields are marked as *</div>
                        {/* first name */}
                        <div className="w-full relative mt-4">
                            <input
                                id="name"
                                type="text"
                                name="name"
                                className={`border shadow-sm text-[#6C727F] bg-white w-[98%] rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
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
                            <div className="text-red-600 min-h-4 text-xs ml-3">{error?.name ? error?.name : null}</div>
                        </div>
                        {/* email */}
                        <div className="w-full relative mt-3">
                            <input
                                id="email"
                                type="email"
                                name="email"
                                className="border shadow-sm text-[#6C727F] bg-white w-[98%] rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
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
                            <div className="text-red-600 min-h-4 text-xs ml-3">{error.email != ' ' && error.email}</div>
                        </div>
                        {/* phone number */}
                        {/* <div className="w-full relative mt-3">
                        <input
                            id="number"
                            type="tel"
                            name="number"
                            className={`border shadow-sm text-[#6C727F] bg-white w-[98%] rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                            placeholder="Enter your mobile number"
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
                                e.target.value = inputValue.replace(/[^0-9]/g, ' ');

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
                        <div className="w-full relative mt-3">
                            <input
                                id="course"
                                type="text"
                                name="course"
                                className={`border shadow-sm text-black ${course != null && 'cursor-not-allowed bg-gray-50'}    w-[98%] rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                                placeholder={course === null ? 'Enter your course name' : ''}
                                value={formData.course.replace(/-/g, ' ')}
                                onChange={handleChange}
                                disabled={course !== null}
                            />
                            {/* {console.log(formData.course)} */}
                            <label
                                htmlFor="coure"
                                className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                            >
                                Course <span className='text-red-600 text-md'>*</span>
                            </label>
                            <div className="text-red-600 min-h-0 text-xs ml-3">{error.course != ' ' && error.course}</div>
                            {filteredCourses.length > 0 && course === null && (
                                <ul className="border border-gray-300 rounded-md  bg-white shadow-sm max-h-40 overflow-y-auto text-sm z-10  relative">
                                    {filteredCourses.map((courseName, index) => (
                                        <li
                                            key={index}
                                            className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                                            onClick={() => {
                                                setFormData(prev => ({
                                                    ...prev,
                                                    course: courseName
                                                }));
                                                setFilteredCourses([]);
                                            }}
                                        >
                                            {courseName}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        {/* city */}
                        <div className="w-full relative mt-7">
                            <input
                                id="city"
                                type="text"
                                name="city"
                                className={`border shadow-sm text-[#6C727F] bg-white w-[98%] rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                                placeholder="Enter your city"
                                value={formData.city}
                                onChange={handleChange}
                            />
                            <label
                                htmlFor="city"
                                className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                            >
                                City <span className='text-red-600 text-md'>*</span>
                            </label>
                            <div className="text-red-600 min-h-4 text-xs ml-3">{error.city != ' ' && error.city}</div>
                        </div>
                        <div className="w-full relative mt-3">
                            <select
                                id="branch"
                                name="branch"
                                className="border shadow-sm text-[#6C727F] bg-white w-[98%] rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer"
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
                                Branch <span className='text-red-600 text-md'>*</span>
                            </label>
                            <div className="text-red-600 min-h-4 text-xs ml-3">{error.branch}</div>
                        </div>
                        <div className='flex justify-center pb-5'>
                            <button onClick={handleSubmit} type="submit" className={`w-[98%] cursor-pointer bg-[#FE543D] text-white py-3 rounded-lg shadow transition`}>
                                Submit
                            </button>
                        </div>
                    </div>
                </form>
            </div>


        </>
    )
}
export default Contactus;

