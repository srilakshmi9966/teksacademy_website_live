"use client";
import React, { useEffect, useState } from "react";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Trophy,
  Target,
  Percent,
  Brain,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { LuRotateCcw } from "react-icons/lu";
import { MdOutlineClose } from "react-icons/md";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const ExamResults = () => {
  const [examData, setExamData] = useState(null);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState(null);

  const router = useRouter();

  /* ----------------------------------------
     Load Exam Data
  ---------------------------------------- */
  useEffect(() => {
    const examTimeAndDate = sessionStorage.getItem("ExamData");
    if (examTimeAndDate) {
      setExamData(JSON.parse(examTimeAndDate));
    }

    // Prevent Back Navigation
    history.pushState(null, "", window.location.href);
    const handlePopState = () => {
      history.pushState(null, "", window.location.href);
    };
    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  /* ----------------------------------------
     Evaluate Exam
  ---------------------------------------- */
  useEffect(() => {
    const evaluateExam = async () => {
      try {
        const response = await fetch(`${apiUrl}/exam/evaluate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: localStorage.getItem("studentExamAttemptId"),
            examId: examData?.examId,
            studentId: examData?.studentregisteredId,
          }),
        });

        setApiStatus(response.status);

        if (!response.ok) {
          throw new Error("Evaluation Failed");
        }

        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Error evaluating exam:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (examData) {
      evaluateExam();
    }
  }, [examData]);

  /* ----------------------------------------
     Auto Redirect (No Timer UI)
  ---------------------------------------- */
  useEffect(() => {
    if (!isLoading && apiStatus === 200) {
      const redirect = setTimeout(() => {
        router.push("/");
      }, 5000); // 10 sec silently

      return () => clearTimeout(redirect);
    }
  }, [isLoading, apiStatus, router]);

  /* ----------------------------------------
     Helper Functions
  ---------------------------------------- */
  const percentage =
    results?.percentage ??
    (
      ((results?.totalMarks || 0) /
        (results?.totalRewardMarks || 1)) *
      100
    ).toFixed(1);

  const passed =
    results?.totalMarks >= results?.totalRewardMarks * 0.75;

  const getStatusIcon = () => {
    if (results?.totalMarks < 0)
      return <XCircle className="w-14 h-14 text-red-500" />;
    if (passed)
      return <Trophy className="w-14 h-14 text-green-500" />;
    return <AlertTriangle className="w-14 h-14 text-yellow-500" />;
  };

  const getStatusColor = () => {
    if (results?.totalMarks < 0) return "text-red-600";
    if (passed) return "text-green-600";
    return "text-yellow-600";
  };

  const onReattempt = () => {
    const formid = localStorage.getItem("formid");
    router.push(`/exam/${formid}/${formid}`);
  };

  const backToHome = () => router.push("/");

  /* ========================================
     LOADING UI
  ======================================== */
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-30"></div>
            <div className="relative bg-blue-50 p-4 rounded-full inline-block">
              <Brain className="w-12 h-12 text-blue-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Evaluating Your Exam
          </h2>
          <p className="text-gray-500 text-sm">
            Please wait while we calculate your results...
          </p>
          <div className="mt-6 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 animate-pulse w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  /* ========================================
     RESULT UI
  ======================================== */
  if (apiStatus === 200) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
        <div className="bg-white max-w-2xl w-full rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 animate-fadeIn">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 text-center">
            <h1 className="text-3xl font-bold">Exam Results</h1>
            <p className="text-blue-100 mt-2">
              Performance Summary
            </p>
          </div>

          {/* Content */}
          <div className="p-8">

            <div className="flex justify-center mb-8">
              {getStatusIcon()}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">

              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <Target className="mx-auto mb-2 text-blue-600" />
                <p className="text-sm text-gray-500">
                  Questions Attempted
                </p>
                <h3 className="text-3xl font-bold">
                  {results?.totalQuestionsAttempted}
                </h3>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <Trophy className="mx-auto mb-2 text-blue-600" />
                <p className="text-sm text-gray-500">
                  Total Score
                </p>
                <h3 className={`text-3xl font-bold ${getStatusColor()}`}>
                  {results?.totalMarks} / {results?.totalRewardMarks}
                </h3>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">
                  Performance
                </span>
                <span className={`font-bold ${getStatusColor()}`}>
                  {percentage}%
                </span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 ${
                    passed
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }`}
                  style={{
                    width: `${Math.min(100, percentage)}%`,
                  }}
                ></div>     
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4">
              {results?.currentStudentAttempt <
                results?.examMaxDetails && (
                <button
                  onClick={onReattempt}
                  className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                >
                  <LuRotateCcw className="mr-2" />
                  Reattempt
                </button>
              )}

              <button
                onClick={backToHome}
                className="flex items-center px-6 py-3 bg-gray-800 text-white rounded-xl hover:bg-black transition"
              >
                <MdOutlineClose className="mr-2" />
                Close
              </button>
            </div>
          </div>
        </div>

        {/* Animation */}
        <style>{`
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    );
  }

  /* ========================================
     Fallback UI
  ======================================== */
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md">
        <Brain className="mx-auto mb-4 text-blue-600 w-12 h-12" />
        <h2 className="text-xl font-semibold mb-2">
          Evaluation in Progress
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          Results will be emailed to you shortly.
        </p>
        <button
          onClick={backToHome}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ExamResults;
