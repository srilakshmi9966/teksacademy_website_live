"use client";
import React, { useState, useEffect } from "react";
import { FaRegClock } from "react-icons/fa6";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Your existing timer component
function ExamTimer({ duration, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState();

  useEffect(() => {
    const fetchRefreshStatus = async () => {
      try {
        const response = await fetch(
          `${apiUrl}/exam/externalsendRefresh/${JSON.parse(
            localStorage.getItem("studentExamAttemptId")
          )}`
        );
        if (!response.ok) throw new Error("Failed to fetch refresh status");
        const data = await response.json();
        setTimeLeft(data?.remainingTime);
      } catch (error) {
        console.error("Error fetching refresh status:", error);
      }
    };
    fetchRefreshStatus();
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp?.();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="fixed top-4 right-4 bg-white rounded-lg shadow-md p-4 flex items-center space-x-2">
      <FaRegClock className="w-5 h-5 text-blue-600" />
      <span className="font-mono text-xl">
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}

// Default export page for Next.js
export default function Page() {
  const handleTimeUp = () => {
    console.log("Time is up!");
  };

  return <ExamTimer duration={300} onTimeUp={handleTimeUp} />;
}
