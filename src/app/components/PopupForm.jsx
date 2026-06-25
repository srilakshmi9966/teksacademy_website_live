"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Awards_Banner_1 from "../../assets/Job-mela.jpg";
import anim from "../../assets/fireworks.gif";
import Image from "next/image";
import idCrad from "../../assets/jo-id.jpg";
import { FaCopy } from "react-icons/fa";
import jsPDF from "jspdf"; // Import jsPDF

export default function PopupForm() {
  const router = useRouter();
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    course: "",
    source: "Career Guidance",
  });
  const [error, setError] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [progressBarProgress, setProgressBarProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const [profileDetails, setProfileDetails] = useState({
    name: "",
    course: "",
    branch: "",
    id: "",
  });

  

  useEffect(() => {
    const popupShown = sessionStorage.getItem('popupShown');
    if (!popupShown) {
      const timer = setTimeout(() => {
        setShowPopup(true);
        sessionStorage.setItem('popupShown', 'true');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    let intervalId;
    if (successMessage) {
      setProgressBarProgress(0);
      const progressBarDuration = 3000;
      const stepDuration = progressBarDuration / 100;
      intervalId = setInterval(() => {
        setProgressBarProgress((prev) => {
          if (prev >= 100) {
            clearInterval(intervalId);
            setTimeout(() => handleSuccessClose(), 0);
            return 100;
          }
          return prev + 1;
        });
      }, stepDuration);
    }
    return () => clearInterval(intervalId);
  }, [successMessage]);

  const handleSuccessClose = () => {
    setShowPopup(false);
    setSuccessMessage("");
    setProgressBarProgress(0);
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleRegister = async () => {
    setMessage("Registrations are closed for this job mela");
    // if (!validateEmail(email)) {
    //   setMessage("❌ Please enter a valid email address.");
    //   return;
    // }

    // setIsLoading(true);

    // try {
    //   const githubUrl = `${apiUrl}/jobs/jobmelacheck`;
    //   const response = await fetch(githubUrl, {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({ email }),
    //   });

    //   const result = await response.json();

    //   if (response.status === 200 && result?.data) {
    //     const { student, jobMela } = result.data;
    //     setProfileDetails({
    //       name: student?.name || "",
    //       course: student?.courses || "",
    //       branch: student?.branch || "",
    //       id: jobMela?.registration_id || "",
    //     });
    //     setIsOpen(false);
    //     setShowSuccess(true);
    //     setMessage(""); // Clear message on success
    //   } else {
    //     setMessage(
    //       result?.message || "❌ Invalid user or registration not found."
    //     );
    //   }
    // } catch (error) {
    //   console.error("Registration Error:", error);
    //   setMessage("❌ Something went wrong. Please try again later.");
    // } finally {
    //   setIsLoading(false);
    // }
  };

  const generateIDCard = async (profileDetails) => {
    console.log("profileDetails", profileDetails);
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4", // Initial format
    });

    const { name, course, branch, id } = profileDetails;

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Calculate image dimensions to take up 90% of page width, maintaining aspect ratio
    const imgData = idCrad.src;
    const imgProps = pdf.getImageProperties(imgData);
    const imgWidth = pageWidth * 0.9;
    const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

    const imageX = (pageWidth - imgWidth) / 1;
    const imageY = (pageHeight - imgHeight) / 1;

    // Add the image to the PDF
    pdf.addImage(imgData, "JPEG", 12, 8, imgWidth, imgHeight);

    const detailsX = imageX + imgWidth / 2;
    const detailsWidth = imgWidth / 2 - 10;
    const detailsY = imageY + 20;

    const maxWidth = detailsWidth * 0.8;

    const courseLines = pdf.splitTextToSize(`Course : ${course}`, maxWidth);
    const nameLines = pdf.splitTextToSize(name, maxWidth);

    let yPos = 30;

    // Add name
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.setTextColor(255, 255, 255);
    pdf.text(nameLines, detailsX + 20, yPos);

    yPos += nameLines.length * 6;

    // Add course
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.setTextColor(255, 255, 255);
    pdf.text(courseLines, detailsX + 20, yPos + 1);

    yPos += courseLines.length * 6; // Adjust 6 for appropriate line spacing
    // Add branch
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.setTextColor(255, 255, 255);
    pdf.text(`Branch : ${branch}`, detailsX + 20, yPos + 2);

    yPos += 12;
    // Add ID
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.setTextColor(255, 255, 255);
    pdf.text(`ID : ${id}`, detailsX + 20, yPos);

    // Save the PDF
    const currentDate = new Date();
    const dateString = currentDate.toISOString().split("T")[0];
    const filename = `ID_Card_${name.replace(/\s+/g, "_")}_${dateString}.pdf`;

    pdf.save(filename);
  };

  return (
    <AnimatePresence>
      {false && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">
          <motion.div
            key="popup"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="rounded-xl shadow-2xl w-full h-screen"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {showSuccess ? (
                <motion.div
                  className="text-center py-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <div className="absolute top-0 left-0 w-full min-h-screen bg-black bg-opacity-50 flex items-center justify-center z-[9999] px-4 py-0">
                    <div className="bg-white rounded-2xl shadow-xl p-6 w-[100%] max-w-xl text-center transform transition-all duration-500 scale-95 animate-slideUp flex flex-col">
                      <p className="text-xl font-semibold text-gray-800 mb-4">
                        <Image
                          width={30}
                          height={30}
                          src={anim.src}
                          alt="Fireworks"
                          className="inline-block mr-2"
                        />
                        Congratulations! You have successfully registered
                        <Image
                          width={30}
                          height={30}
                          src={anim.src}
                          alt="Fireworks"
                          className="inline-block ml-2"
                        />
                      </p>
                      <p className="text-lg font-semibold text-gray-800 mb-4 underline">
                        Join WhatsApp community for job mela updates
                      </p>
                      <div className="flex items-center justify-between mt-2 bg-gray-100 p-3 rounded-lg">
                        <a
                          href="https://chat.whatsapp.com/DhnLmaHpQj87pWw1ABcHry"
                          target="_blank"
                          className="text-gray-800 text-sm font-semibold overflow-hidden truncate"
                          title="Click to open link"
                        >
                          https://chat.whatsapp.com/DhnLmaHpQj87pWw1ABcHry
                        </a>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(
                              "https://chat.whatsapp.com/DhnLmaHpQj87pWw1ABcHry"
                            );
                            alert("Link copied to clipboard!");
                          }}
                          className="text-gray-600 text-lg hover:text-[#FC6441] focus:outline-none"
                        >
                          <FaCopy />
                        </button>
                      </div>
                      <p className="text-lg font-semibold text-gray-800 mt-2 underline">
                        Download Your Entry Pass
                      </p>
                      <div
                        className="w-100 h-60 bg-contain bg-center bg-no-repeat rounded-lg flex items-center justify-end"
                        style={{ backgroundImage: `url('${idCrad.src}')` }}
                      >
                        <div className="flex flex-col text-left h-[50%] w-1/3 sm:mt-12 lg:justify-between lg:mt-5 text-xs lg:text-base mr-3">
                          <p
                            className="text-white truncate overflow-hidden whitespace-nowrap pr-3"
                            title={profileDetails.name}
                          >
                            {profileDetails.name}
                          </p>
                          <p
                            className="text-white truncate overflow-hidden whitespace-nowrap pr-3"
                            title={profileDetails.course}
                          >
                            {`Course : ${profileDetails.course}`}
                          </p>
                          <p
                            className="text-white truncate overflow-hidden whitespace-nowrap"
                            title={profileDetails.branch}
                          >
                            {`Branch : ${profileDetails.branch}`}
                          </p>
                          <p
                            className="text-white truncate overflow-hidden whitespace-nowrap"
                            title={profileDetails.id}
                          >
                            {`ID : ${profileDetails.id}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <button
                          onClick={() => generateIDCard(profileDetails)}
                          className=" px-6 py-2 bg-[#FC6441] text-white rounded-lg hover:text-[#FC6441] border border-[#FC6441] transition self-center mb-2 hover:bg-white"
                        >
                          Download
                        </button>
                        <button
                          onClick={handleSuccessClose}
                          className=" px-6 py-2 bg-[#ffffff] text-[#FC6441] rounded-lg hover:bg-white hover:text-[#FC6441] border border-[#FC6441] transition self-center"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="w-full">
                    <div className="absolute top-0 left-0 w-full h-full min-h-screen bg-black bg-opacity-50 flex items-center justify-center z-[999] px-4 py-0">
                      <div
                        className="flex flex-col h-60 w-full md:max-w-xl md:h-80 lg:h-96 lg:max-w-2xl justify-between rounded shadow-lg bg-contain bg-no-repeat bg-center"
                        style={{
                          backgroundImage: `url(${Awards_Banner_1.src})`,
                        }}
                      >
                        <div className="flex justify-end">
                          <button
                            onClick={handleSuccessClose}
                            className="text-red-500 hover:text-white relative top-10 right-2 md:top-12 lg:top-4 text-2xl font-bold z-10"
                          >
                            &times;
                          </button>
                        </div>
                        <div className="flex flex-col items-end self-end lg:items-end relative bottom-8 md:bottom-14  lg:bottom-6 md:right-4 space-y-1 lg:space-y-2">
                          <input
                            type="email"
                            placeholder="Enter your mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className=" md:h-auto md:px-1  text-black md:py-0 lg:py-1 lg:w-64 lg:px-2 rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          />

                          <button
                            onClick={handleRegister}
                            className={`h-6 text-xs md:h-auto md:px-1 md:py-0.5 lg:px-2 lg:py-1 flex justify-center items-center font-normal text-white bg-[#FC6441] hover:bg-white hover:text-[#FC6441] border border-[#FC6441] rounded-sm transition ${
                              isLoading ? "cursor-not-allowed" : ""
                            }`}
                            disabled={isLoading}
                          >
                            {isLoading ? "Registering..." : "Register Now"}
                          </button>
                          {message && (
                            <p className="text-white mt-4 text-xs">{message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
