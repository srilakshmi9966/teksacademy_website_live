"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
const batch = ({ isOpen, onClose, courselist }) => {
  console.log(courselist?.course, courselist?.branch, 'coursdfselistcourselist')
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    course: "",
    source: "Batch Request",
  });


  console.log(formData, "fkhggfd")

  const [error, setError] = useState({});
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      branch: courselist?.branch,
      course: courselist?.course
    }))
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflowY = "scroll";
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflowY = "";
      window.scrollTo(0, parseInt(scrollY || "0") * -1);
    }

    // Cleanup function
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflowY = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setError((prev) => ({ ...prev, [name]: "" }));

    if (name === "number") {
      const numericValue = value.replace(/\D/g, "");
      if (value !== numericValue && value !== "") {
        setError((prev) => ({
          ...prev,
          number: "Only numbers are allowed",
        }));
      } else {
        setError((prev) => ({ ...prev, number: "" }));
      }

      if (numericValue.length <= 10) {
        setFormData((prev) => ({ ...prev, [name]: numericValue }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, number, course } = formData;
    console.log("dshfsdj", course, formData)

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
    };

    setError(errorMessages);
    const hasErrors = Object.values(errorMessages).some((message) => message !== "");

    if (hasErrors) {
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
          course: course,
          source: "Batch Request",
        });
        onClose();
        router.push("/thankyou");
      }
    } catch (apiError) {
      console.error("Form submission failed:", apiError);
      alert("Form submission failed! Please try again.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151010e0] bg-opacity-5 backdrop-filter backdrop-blur-xs px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-md shadow-lg relative flex flex-col items-center justify-center text-center p-4 sm:p-6 w-[90%] lg:w-[360px] xl:w-[380px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl font-bold"
          aria-label="Close modal"
        >
          &times;
        </button>

        <h2 className="text-xl font-semibold mb-6 text-[#2a619d] flex justify-center items-center">Enquire about New Batches! </h2>
        <form onSubmit={handleSubmit} className=" w-full " >
          <div className="space-y-2 lg:space-y-2 ">
            <div className="flex space-x-2">
              <div className="w-full relative">
                <input
                  id="name"
                  type="text"
                  name="name"
                  className={`border text-[0.8rem] 3xl:text-[1rem] shadow-sm text-[#6C727F] bg-white w-full rounded-lg py-2.5 px-3.5 focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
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
                <div className="text-red-600 min-h-4 text-xs ml-3 justify-start flex">
                  {error.name && error.name}
                </div>
              </div>
            </div>

            <div className="w-full relative">
              <input
                id="email"
                type="email"
                name="email"
                className="border shadow-sm 3xl:text-[1rem] text-[#6C727F] bg-white w-full rounded-lg py-2.5 px-3.5 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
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
              <div className="text-red-600 min-h-4 text-xs ml-3 justify-start flex">
                {error.email && error.email}
              </div>
            </div>

            <div className="w-full relative">
              <input
                id="number"
                type="tel"
                name="number"
                className={`border text-[0.8rem] 3xl:text-[1rem] shadow-sm text-[#6C727F] bg-white w-full rounded-lg py-2.5 px-3.5 focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                placeholder="Enter mobile number"
                value={formData.number}
                onChange={handleChange}
                inputMode="numeric"
                pattern="\d*"
                maxLength={10}
              />
              <label
                htmlFor="number"
                className="text-[0.7rem] 3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
              >
                Mobile no <span className="text-red-600 text-md">*</span>
              </label>
              <div className="text-red-600 min-h-4 text-xs ml-3 justify-start flex">{error.number}</div>
            </div>

            <div className="w-full relative mt-4">
              <input
                id="course"
                type="text"
                name="course"
                className={`bg-gray-50 border shadow-sm cursor-not-allowed text-black w-full rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}
                placeholder="Enter your Course name"
                value={courselist?.course || ''}

                onChange={handleChange}
                disabled
              />
              {/* {console.log(courselist?.course,"courselist?.course")} */}
              <label
                htmlFor="course"
                className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
              >
                Course <span className='text-red-600 text-md'>*</span>
              </label>
              <div className="text-red-600 min-h-4 text-xs ml-3 justify-start flex">{error.course}</div>
            </div>
            <div className="w-full relative">
              <input
                id="Branch"
                type="text"
                name="Branch"
                className={`border shadow-sm  cursor-not-allowed 3xl:text-[1rem] text-black bg-gray-50 w-full rounded-lg p-3 text-[0.8rem] focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]`}

                value={courselist?.branch || ''}
                onChange={handleChange}
                disabled
              />
              <label
                htmlFor="Branch"
                className="text-[0.7rem] 3xl:text-[0.8rem] text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
              >
                Branch <span className="text-red-600 text-md">*</span>
              </label>
              <div className="text-red-600 min-h-4 text-xs ml-3">
                {error.city != " " && error.city}
              </div>
            </div>
          </div>

          <div className="mt-0 flex justify-center pb-2 pt-2">
            <button
              type="submit"
              className={`w-full cursor-pointer text-base 3xl:text-xl bg-[#FE543D] text-white py-3 3xl:py-3 lg:py-2 rounded-lg shadow transition`}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default batch;