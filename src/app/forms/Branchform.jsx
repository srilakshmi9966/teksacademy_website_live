'use client'
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast";
import { MobileOtpField } from "../components/OtpVerification";


// ─── Branch → Courses mapping (derived from screenshots) ─────────────────────
const BRANCH_COURSES = {
    "best-software-training-institute-ameerpet": [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "AWS & DevOps",
        "Digital Marketing",
        "BIM",
        "AutoCAD",
        "Revit MEP",
    ],
    "best-software-training-institute-hitec-city": [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "AWS & DevOps",
        "Digital Marketing",
        "Testing Tools",
        "Data Analytics",
    ],
    "best-software-training-institute-secunderabad": [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "AWS & DevOps",
        "Digital Marketing",
        "SAP FICO",
        "Multimedia",
        "Medical Coding",
        "BFSI",
        "PMP",
    ],
    "best-software-training-institute-dilsukhnagar": [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "AWS & DevOps",
        "Digital Marketing",
        "BIM",
        "AutoCAD",
        "Revit MEP",
    ],
    "best-software-training-institute-mehdipatnam": [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "AWS & DevOps",
        "Digital Marketing",
        "BIM",
        "AutoCAD",
        "Revit MEP",
    ],
    "best-software-training-institute-kukatpally": [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "AWS & DevOps",
        "Digital Marketing",
        "Testing Tools",
        "Data Analytics",
    ],
    "best-software-training-institute-bangalore": [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "AWS & DevOps",
        "Digital Marketing",
        "Testing Tools",
        "Data Analytics",
    ],
    "best-software-training-institute-visakhapatnam": [
        "Full Stack Python",
        "Full Stack Java",
        "Data Science",
        "AWS & DevOps",
        "Digital Marketing",
        "BIM",
        "Medical Coding",
        "AutoCAD",
    ],
    "best-software-training-institute-salem": [
        "Data Analytics",
        "BIM",
        "Revit MEP",
        "AutoCAD",
    ],
};

// ─── Fallback: plain branch name → slug key ───────────────────────────────────
// Handles cases where the `branch` prop is a display name like "Salem" or
// "Ameerpet" instead of the full slug.
const NAME_TO_SLUG = {
    "ameerpet":       "best-software-training-institute-ameerpet",
    "hitec city":     "best-software-training-institute-hitec-city",
    "hiteccity":      "best-software-training-institute-hitec-city",
    "hitec-city":     "best-software-training-institute-hitec-city",
    "secunderabad":   "best-software-training-institute-secunderabad",
    "dilsukhnagar":   "best-software-training-institute-dilsukhnagar",
    "mehdipatnam":    "best-software-training-institute-mehdipatnam",
    "kukatpally":     "best-software-training-institute-kukatpally",
    "bangalore":      "best-software-training-institute-bangalore",
    "visakhapatnam":  "best-software-training-institute-visakhapatnam",
    "salem":          "best-software-training-institute-salem",
};

// Helper – resolves any branch prop format to a BRANCH_COURSES key
// Handles:
//   "/branch/best-software-training-institute-ameerpet"  → slug key
//   "best-software-training-institute-ameerpet"          → slug key (direct match)
//   "Ameerpet" / "Salem" / "Hitec City"                  → slug key via NAME_TO_SLUG
const getSlug = (branch = "") => {
    const stripped = branch.replace(/^\/branch\//, "").trim();
    // Direct slug match
    if (BRANCH_COURSES[stripped]) return stripped;
    // Plain name fallback (case-insensitive)
    return NAME_TO_SLUG[stripped.toLowerCase()] || stripped;
};

const Branchform = ({ branch }) => {
    const router = useRouter();
    const dropdownRef = useRef(null);

    const [isOtpVerified, setIsOtpVerified] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        number: "",
        course: "",
        city: "",
        branch: "",
        course_branch: "",
        source: "Branch Request - Website",
    });
    const [error, setError] = useState({});

    // Derived list of courses for this branch
    const slug = getSlug(branch);
    const courseList = BRANCH_COURSES[slug] || [];

    // Sync branch fields whenever the prop changes
    useEffect(() => {
        setFormData((prev) => ({
            ...prev,
            branch: branch,
            course_branch: branch,
            course: "",          // reset course when branch changes
        }));
        setError({});
    }, [branch]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const handleChange = (e) => {
        const { value, name } = e.target;
        setError((prev) => ({ ...prev, [name]: "" }));
        if (name === "number" && value.length > 10) return;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCourseSelect = (courseName) => {
        setError((prev) => ({ ...prev, course: "" }));
        setFormData((prev) => ({ ...prev, course: courseName }));
        setDropdownOpen(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { name, email, number, course, city } = formData;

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
            number: !/^\d{10}$/.test(number)
                ? "Enter the valid Mobile Number"
                : "",
            course: !course.trim() ? "Please Select a Course" : "",
            city: !city.trim()
                ? "Please Enter the City"
                : /\d/.test(city)
                ? "Enter valid City"
                : "",
        };

        const hasError = Object.entries(errorMessages).find(
            ([, message]) => message !== ""
        );
        if (hasError) {
            const [field, message] = hasError;
            setError((prev) => ({ ...prev, [field]: message }));
            return;
        }

        if (!isOtpVerified) {
            toast.error("Please verify OTP");
            return;
        }

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL;
            const { status } = await axios.post(`${API_URL}/lead/create`, formData);
            if (status === 201) {
                setFormData({
                    name: "",
                    number: "",
                    email: "",
                    course: "",
                    branch: branch,
                    course_branch: branch,
                    city: "",
                    source: "Branch Request - Website",
                });
                router.push("/thankyou");
            }
        } catch (err) {
            console.error(err);
            toast.error("Form submission failed!");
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

            <form onSubmit={handleSubmit} method="post" className="px-2">
                <div className="space-y-4">

                    {/* First Name */}
                    <div className="w-full relative mt-4">
                        <input
                            id="first-name"
                            type="text"
                            name="name"
                            className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        <label
                            htmlFor="first-name"
                            className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                        >
                            First Name<span className="text-red-600 text-md">*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs ml-3">{error?.name || ""}</div>
                    </div>

                    {/* Email */}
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
                            Email <span className="text-red-600 text-md">*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs ml-3">{error.email || ""}</div>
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

                    {/* ── Course Dropdown ─────────────────────────────────────── */}
                    <div className="w-full relative mt-4" ref={dropdownRef}>
                        {/* Trigger input */}
                        <div
                            onClick={() => courseList.length > 0 && setDropdownOpen((o) => !o)}
                            className={`border shadow-sm bg-white w-full rounded-lg px-3.5 py-3 text-sm flex items-center justify-between cursor-pointer select-none
                                ${formData.course ? "text-[#6C727F]" : "text-[#6C727F]"}
                                ${courseList.length === 0 ? "opacity-50 cursor-not-allowed" : ""}
                            `}
                        >
                            <span className={formData.course ? "text-[#000]" : "text-[#000]"}>
                                {formData.course || "Select a course"}
                            </span>
                            {/* Chevron */}
                            <svg
                                className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

                        {/* Floating label */}
                        <label className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white truncate max-w-[calc(100%-18px)]">
                            Course <span className="text-red-600 text-md">*</span>
                        </label>

                        {/* Dropdown list */}
                        {dropdownOpen && courseList.length > 0 && (
                            <ul className="absolute z-50 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-52 overflow-y-auto">
                                {courseList.map((course) => (
                                    <li
                                        key={course}
                                        onClick={() => handleCourseSelect(course)}
                                        className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-blue-50 hover:text-blue-600 transition-colors
                                            ${formData.course === course ? "bg-blue-50 text-blue-600 font-medium" : "text-[#6C727F]"}
                                        `}
                                    >
                                        {course}
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="text-red-600 min-h-4 text-xs ml-3">{error.course || ""}</div>
                    </div>
                    {/* ── End Course Dropdown ──────────────────────────────────── */}

                    {/* Branch (disabled, visible for user) */}
                    <div className="w-full relative mt-4">
                        <input
                            id="branch"
                            type="text"
                            name="branch"
                            className="border shadow-sm cursor-not-allowed text-black bg-gray-50 w-full rounded-lg px-3.5 py-3 text-sm outline-none transition-all peer"
                            value={formData.branch}
                            disabled
                        />
                        <label
                            htmlFor="branch"
                            className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white"
                        >
                            Branch <span className="text-red-600 text-md">*</span>
                        </label>
                    </div>

                    {/* Hidden field for course_branch */}
                    <input type="hidden" name="course_branch" value={formData.course_branch} />

                    {/* City */}
                    <div className="w-full relative mt-4">
                        <input
                            id="city"
                            type="text"
                            name="city"
                            className="border shadow-sm text-[#6C727F] bg-white w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer"
                            placeholder="Enter your city name"
                            value={formData.city}
                            onChange={handleChange}
                        />
                        <label
                            htmlFor="city"
                            className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                        >
                            City <span className="text-red-600 text-md">*</span>
                        </label>
                        <div className="text-red-600 min-h-4 text-xs ml-3">{error.city || ""}</div>
                    </div>

                </div>

                <div className="flex justify-center pb-4 mt-2">
                    <button
                        type="submit"
                        className="w-full cursor-pointer bg-[#FE543D] text-white py-3 rounded-lg shadow transition hover:bg-[#e04433]"
                    >
                        Submit
                    </button>
                </div>
            </form>
        </>
    );
};

export default Branchform;