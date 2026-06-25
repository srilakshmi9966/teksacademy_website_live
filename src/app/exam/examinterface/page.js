"use client";
import React, { useEffect, useState, useCallback, useMemo } from "react";
import  ExamTimer  from "../examtimer/page";
import { TbAlertTriangle } from "react-icons/tb";
import { FiCheckCircle } from "react-icons/fi";
import { IoAlertCircleOutline } from "react-icons/io5";
import  MultipleChoiceQuestion  from "../mcq/page";
import  MatchingQuestion  from "../matchthefollowing/page";
import { IoTimeOutline } from "react-icons/io5";
import { FaArrowLeft } from "react-icons/fa6";
import { BsSend } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa6";
import { TfiSave } from "react-icons/tfi";
import { FaArrowRightLong } from "react-icons/fa6";
import Swal from "sweetalert2";
import { useRouter, useParams } from "next/navigation";
import  DescriptiveQuestion  from "../descriptivequestion/page";
import  FillInTheBlanksQuestion  from "../fillintheblank/page";
import { MdClear, MdPreview } from "react-icons/md";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Answer Status Enum
const AnswerStatus = {
  NOT_ANSWERED: "not_answered",
  SAVED: "saved",
  MARKED_FOR_REVIEW: "marked_for_review",
  ANSWERED_NOT_SAVED: "answered_not_saved",
};

const isEqualAnswer = (a, b) => {
  if (a == null && b == null) return true;
  if (a == null || b == null) return false;
  if (typeof a === "string" && typeof b === "string") {
    return a.trim() === b.trim();
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return JSON.stringify(a) === JSON.stringify(b);
  }
  return a === b;
};

const hasValidAnswer = (answer) => {
  if (answer == null) return false;
  if (typeof answer === "string") {
    return answer.trim().length > 0;
  }
  if (Array.isArray(answer)) {
    return answer.length > 0;
  }
  return true;
};

const toPascalCaseWithSpaces = (sentence) => {
  if (!sentence) return "";
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

export default function ExamInterface({
  exam,
  onSubmit,
  studentAttemp,
  studentregisteredId,
  examId,
}) {
  const router = useRouter();
  const { id } = useParams();

  // State Management
  const [currentSection, setCurrentSection] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [answerStatus, setAnswerStatus] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [examTime, setExamTime] = useState(null);
  const [timeExpired, setTimeExpired] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewStats, setReviewStats] = useState(null);
  const [unsavedChanges, setUnsavedChanges] = useState({});
  const [actionFeedback, setActionFeedback] = useState({});

  const [tabViolationCount, setTabViolationCount] = useState(0);
const [isTabWarningShown, setIsTabWarningShown] = useState(false);


  // Clear feedback after timeout
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setActionFeedback({});
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [actionFeedback]);

 useEffect(() => {
  if (submitted || timeExpired) return;

  let violationLocked = false;

  const handleVisibilityChange = () => {
    if (document.hidden && !violationLocked) {
      violationLocked = true;

      setTabViolationCount((prev) => {
        const newCount = prev + 1;

        if (newCount === 1) {
          Swal.fire({
            icon: "warning",
            title: "Tab Switching Detected!",
            text: "You are not allowed to switch tabs. Next attempt will terminate the exam.",
            confirmButtonColor: "#d33",
          });
        }

        if (newCount === 2) {
          autoTerminateExam();
        }

        return newCount;
      });

      // unlock after short delay to avoid double trigger
      setTimeout(() => {
        violationLocked = false;
      }, 1000);
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}, [submitted, timeExpired]);





  // Derived Data
  const sectionsOfExam = useMemo(() => {
    if (!exam?.examQuestions) return [];
    return [...new Set(exam.examQuestions.map((q) => q.sectionId))];
  }, [exam]);

  const sections = useMemo(() => {
    if (!exam?.examQuestions) return [];
    const sectionMap = new Map();
    exam.examQuestions.forEach((q) => {
      if (!sectionMap.has(q.sectionId)) {
        sectionMap.set(q.sectionId, q.sectionName);
      }
    });
    return Array.from(sectionMap.entries()).map(([id, name]) => ({
      id,
      name: name || `Section ${id}`,
    }));
  }, [exam]);

  // Initialize current section
  useEffect(() => {
    if (sections.length > 0 && !currentSection) {
      setCurrentSection(sections[0].id);
    }
  }, [sections, currentSection]);

  const currentSectionQuestions = useMemo(() => {
    if (!exam?.examQuestions || !currentSection) return [];
    return exam.examQuestions.filter((q) => q.sectionId === currentSection);
  }, [exam, currentSection]);

  const currentQuestion = currentSectionQuestions[currentQuestionIndex];

  const isFirstSection = useMemo(() => {
    return currentSection === sections[0]?.id;
  }, [currentSection, sections]);

  const isLastSection = useMemo(() => {
    return currentSection === sections[sections.length - 1]?.id;
  }, [currentSection, sections]);

  const isFirstQuestionInSection = currentQuestionIndex === 0;
  const isLastQuestionInSection =
    currentQuestionIndex === currentSectionQuestions.length - 1;

  // Load saved state from localStorage on mount
  useEffect(() => {
    const loadSavedState = async () => {
      try {
        const examData = sessionStorage.getItem("ExamData");
        if (examData) {
          setExamTime(JSON.parse(examData));
        }

        // Load answers from localStorage
        const savedAnswers = {};
        const savedStatus = {};
        const studentAttemptId = localStorage.getItem("studentExamAttemptId");

        if (exam?.examQuestions) {
          for (const question of exam.examQuestions) {
            const stored = localStorage.getItem(
              `${studentAttemptId}_${question.id}`,
            );
            if (stored) {
              try {
                const parsed = JSON.parse(stored);
                if (parsed.answer !== undefined) {
                  savedAnswers[question.id] = parsed.answer;
                  savedStatus[question.id] =
                    parsed.status || AnswerStatus.SAVED;
                }
              } catch (e) {
                console.error("Error parsing stored answer:", e);
              }
            }
          }
        }

        setAnswers(savedAnswers);
        setAnswerStatus(savedStatus);
        setHydrated(true);
      } catch (error) {
        console.error("Error loading saved state:", error);
        setHydrated(true);
      }
    };

    if (exam) {
      loadSavedState();
    }
  }, [exam]);

  // Save to localStorage whenever answers or status change
  useEffect(() => {
    if (!hydrated || !exam) return;

    const studentAttemptId = localStorage.getItem("studentExamAttemptId");
    if (!studentAttemptId) return;

    const timeoutId = setTimeout(() => {
      exam.examQuestions.forEach((question) => {
        const answer = answers[question.id];
        const status = answerStatus[question.id] || AnswerStatus.NOT_ANSWERED;

        if (answer !== undefined || status !== AnswerStatus.NOT_ANSWERED) {
          localStorage.setItem(
            `${studentAttemptId}_${question.id}`,
            JSON.stringify({
              answer,
              status,
              timestamp: Date.now(),
            }),
          );
        }
      });
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [answers, answerStatus, exam, hydrated]);

  const handleTimeUp = () => {
    setTimeExpired(true);
    handleFinalSubmit({ autoSubmit: true });
  };

  const getQuestionStatus = useCallback(
    (questionId) => {
      return answerStatus[questionId] || AnswerStatus.NOT_ANSWERED;
    },
    [answerStatus],
  );

  const getQuestionStatusColor = useCallback(
    (questionId, isActive = false) => {
      if (isActive) {
        return "bg-blue-500 text-white border-blue-600 ring-2 ring-offset-1 ring-blue-300";
      }

      const status = getQuestionStatus(questionId);
      switch (status) {
        case AnswerStatus.SAVED:
          return "bg-green-100 border-green-500 text-green-800 ring-1 ring-green-300";
        case AnswerStatus.MARKED_FOR_REVIEW:
          return "bg-yellow-100 border-yellow-500 text-yellow-800 ring-1 ring-yellow-300";
        case AnswerStatus.ANSWERED_NOT_SAVED:
          return "bg-orange-100 border-orange-500 text-orange-800 ring-1 ring-orange-300";
        default:
          return "bg-white border-gray-300 text-gray-700 hover:bg-gray-50";
      }
    },
    [getQuestionStatus],
  );

  const handleMultipleChoiceAnswer = (questionId, optionId) => {
    if (timeExpired) return;

    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));

    setAnswerStatus((prev) => ({
      ...prev,
      [questionId]: AnswerStatus.ANSWERED_NOT_SAVED,
    }));

    setUnsavedChanges((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const handleMatchingAnswer = (questionId, pairs) => {
    if (timeExpired) return;

    setAnswers((prev) => ({
      ...prev,
      [questionId]: pairs,
    }));

    setAnswerStatus((prev) => ({
      ...prev,
      [questionId]: AnswerStatus.ANSWERED_NOT_SAVED,
    }));

    setUnsavedChanges((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const handleFillTheBlankAnswer = (questionId, newAnswers) => {
    if (timeExpired) return;

    setAnswers((prev) => ({
      ...prev,
      [questionId]: newAnswers,
    }));

    setAnswerStatus((prev) => ({
      ...prev,
      [questionId]: AnswerStatus.ANSWERED_NOT_SAVED,
    }));

    setUnsavedChanges((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const handleDescriptiveAnswer = (questionId, value) => {
    if (timeExpired) return;

    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));

    setAnswerStatus((prev) => ({
      ...prev,
      [questionId]: AnswerStatus.ANSWERED_NOT_SAVED,
    }));

    setUnsavedChanges((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const transformAnswersForAPI = (answers, status = AnswerStatus.SAVED) => {
    const responses = [];

    for (const questionId in answers) {
      const question = exam?.examQuestions?.find(
        (q) => q.id === parseInt(questionId),
      );
      if (!question) continue;

      const answerValue = answers[questionId];

      switch (question.questionType) {
        case "Multiple Choice":
          responses.push({
            questionsId: parseInt(questionId),
            selectedOptionId: answerValue || null,
            saved: status === AnswerStatus.SAVED ? 1 : 0,
          });
          break;

        case "Descriptive":
          responses.push({
            questionsId: parseInt(questionId),
            answerText: answerValue || "",
            saved: status === AnswerStatus.SAVED ? 1 : 0,
          });
          break;

        case "Fill in the Blanks":
          responses.push({
            questionsId: parseInt(questionId),
            answerText: typeof answerValue === "string" ? answerValue : "",
            saved: status === AnswerStatus.SAVED ? 1 : 0,
          });
          break;

        case "Match the Following":
          if (Array.isArray(answerValue)) {
            const questionPairs = answerValue.map((pair) => [
              pair.left,
              pair.right,
            ]);
            responses.push({
              questionsId: parseInt(questionId),
              questionPairs,
              saved: status === AnswerStatus.SAVED ? 1 : 0,
            });
          }
          break;
      }
    }

    return {
      studentExamId: parseInt(localStorage.getItem("studentExamAttemptId")),
      responses,
    };
  };

  const handleSaveAnswer = async (questionId) => {
    if (timeExpired || submitted) return;

    const currentAnswer = answers[questionId];
    if (!hasValidAnswer(currentAnswer)) {
      // Visual feedback on button instead of popup
      setActionFeedback({
        [questionId]: { type: "error", message: "No answer to save" }
      });
      return;
    }

    setIsLoading(true);

    try {
      const payload = transformAnswersForAPI(
        { [questionId]: currentAnswer },
        AnswerStatus.SAVED,
      );

      const response = await fetch(`${apiUrl}/exam/saveExamResponse`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to save answer");

      setAnswerStatus((prev) => ({
        ...prev,
        [questionId]: AnswerStatus.SAVED,
      }));

      setUnsavedChanges((prev) => ({
        ...prev,
        [questionId]: false,
      }));

      // Visual success feedback on button
      setActionFeedback({
        [questionId]: { type: "success", message: "Saved!" }
      });

    } catch (error) {
      console.error("Error saving answer:", error);
      // Visual error feedback on button
      setActionFeedback({
        [questionId]: { type: "error", message: "Save failed" }
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkForReview = async (questionId) => {
    if (timeExpired || submitted) return;

    const currentAnswer = answers[questionId];
    if (!hasValidAnswer(currentAnswer)) {
      setActionFeedback({
        [questionId]: { type: "error", message: "No answer to review" }
      });
      return;
    }

    setIsLoading(true);

    try {
      const payload = transformAnswersForAPI(
        { [questionId]: currentAnswer },
        AnswerStatus.MARKED_FOR_REVIEW,
      );

      const response = await fetch(`${apiUrl}/exam/saveExamResponse`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to mark for review");

      setAnswerStatus((prev) => ({
        ...prev,
        [questionId]: AnswerStatus.MARKED_FOR_REVIEW,
      }));

      setUnsavedChanges((prev) => ({
        ...prev,
        [questionId]: false,
      }));

      setActionFeedback({
        [questionId]: { type: "review", message: "Marked for review!" }
      });

    } catch (error) {
      console.error("Error marking for review:", error);
      setActionFeedback({
        [questionId]: { type: "error", message: "Review failed" }
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearAnswer = (questionId) => {
    if (timeExpired || submitted) return;

    // Use confirm dialog for destructive action (only popup kept for clear)
    Swal.fire({
      title: "Clear Answer?",
      text: "Are you sure you want to clear your answer?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, clear it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setAnswers((prev) => {
          const newAnswers = { ...prev };
          delete newAnswers[questionId];
          return newAnswers;
        });

        setAnswerStatus((prev) => ({
          ...prev,
          [questionId]: AnswerStatus.NOT_ANSWERED,
        }));

        setUnsavedChanges((prev) => ({
          ...prev,
          [questionId]: false,
        }));

        const studentAttemptId = localStorage.getItem("studentExamAttemptId");
        localStorage.removeItem(`${studentAttemptId}_${questionId}`);

        setActionFeedback({
          [questionId]: { type: "cleared", message: "Answer cleared" }
        });
      }
    });
  };

  const handleQuestionSelection = (questionId) => {
    if (timeExpired) return;

    const question = exam?.examQuestions?.find((q) => q.id === questionId);
    if (!question) return;

    if (question.sectionId !== currentSection) {
      setCurrentSection(question.sectionId);
      const sectionQuestions = exam.examQuestions.filter(
        (q) => q.sectionId === question.sectionId,
      );
      const index = sectionQuestions.findIndex((q) => q.id === questionId);
      setCurrentQuestionIndex(index >= 0 ? index : 0);
    } else {
      const index = currentSectionQuestions.findIndex(
        (q) => q.id === questionId,
      );
      setCurrentQuestionIndex(index >= 0 ? index : 0);
    }
  };

  const handleSectionChange = (sectionId) => {
    if (timeExpired) return;
    setCurrentSection(sectionId);
    setCurrentQuestionIndex(0);
  };

  const handleNextQuestion = () => {
    if (timeExpired) return;

    if (unsavedChanges[currentQuestion?.id]) {
      // Visual warning instead of popup
      setActionFeedback({
        [currentQuestion.id]: { type: "warning", message: "Save before next" }
      });
      return;
    }

    if (isLastQuestionInSection) {
      if (!isLastSection) {
        const currentIndex = sections.findIndex(s => s.id === currentSection);
        const nextSection = sections[currentIndex + 1];
        if (nextSection) {
          setCurrentSection(nextSection.id);
          setCurrentQuestionIndex(0);
        }
      }
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (timeExpired) return;

    if (isFirstQuestionInSection) {
      if (!isFirstSection) {
        const currentIndex = sections.findIndex(s => s.id === currentSection);
        const prevSection = sections[currentIndex - 1];
        if (prevSection) {
          const prevSectionQuestions = exam.examQuestions.filter(
            (q) => q.sectionId === prevSection.id,
          );
          setCurrentSection(prevSection.id);
          setCurrentQuestionIndex(prevSectionQuestions.length - 1);
        }
      }
    } else {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const calculateExamStats = useCallback(() => {
    if (!exam?.examQuestions) return null;

    const total = exam.examQuestions.length;
    let saved = 0;
    let markedForReview = 0;
    let answeredNotSaved = 0;
    let notAnswered = 0;

    exam.examQuestions.forEach((question) => {
      const status = answerStatus[question.id] || AnswerStatus.NOT_ANSWERED;
      switch (status) {
        case AnswerStatus.SAVED:
          saved++;
          break;
        case AnswerStatus.MARKED_FOR_REVIEW:
          markedForReview++;
          break;
        case AnswerStatus.ANSWERED_NOT_SAVED:
          answeredNotSaved++;
          break;
        default:
          notAnswered++;
      }
    });

    return {
      total,
      saved,
      markedForReview,
      answeredNotSaved,
      notAnswered,
      answered: saved + markedForReview + answeredNotSaved,
    };
  }, [exam, answerStatus]);

  const handleShowReview = () => {
    const stats = calculateExamStats();
    setReviewStats(stats);
    setShowReviewModal(true);
  };
  // ✅ Add here (inside ExamInterface, before return)

const autoTerminateExam = async () => {
  try {
    setTimeExpired(true);
    setSubmitted(true);

    const studentAttempt = localStorage.getItem("studentExamAttemptId");
    if (!studentAttempt) return;

    const payload = {
      studentExamId: parseInt(studentAttempt),
      responses: [],
      terminatedDueToViolation: true,
      finalSubmit: true,
    };

    await fetch(`${apiUrl}/exam/saveExamResponse`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    router.push(`/exam/examresults/${studentAttempt}`);
  } catch (error) {
    console.error("Auto termination failed:", error);
  }
};

// const handleFinalSubmit = async () => {


  const handleFinalSubmit = async () => {
    try {
      const result = await Swal.fire({
        title: "Submit Exam?",
        text: "Are you sure you want to submit the exam? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#2563eb",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, submit it!",
      });

      if (!result.isConfirmed) return;

      setIsLoading(true);
      
      const studentAttempt = localStorage.getItem("studentExamAttemptId");
      
      if (!studentAttempt) {
        Swal.fire({
          icon: "error",
          title: "Session Expired",
          text: "Student attempt ID missing. Please restart the exam.",
        });
        return;
      }

      // Save all unsaved answers first
      const allAnswers = { ...answers };
      
      // Transform all answers for final submission
      const responses = [];
      
      for (const question of exam.examQuestions) {
        const answerValue = allAnswers[question.id];
        const status = answerStatus[question.id] || AnswerStatus.NOT_ANSWERED;
        
        if (hasValidAnswer(answerValue)) {
          switch (question.questionType) {
            case "Multiple Choice":
              responses.push({
                questionsId: question.id,
                selectedOptionId: answerValue || null,
                saved: 1,
              });
              break;
              
            case "Descriptive":
              responses.push({
                questionsId: question.id,
                answerText: answerValue || "",
                saved: 1,
              });
              break;
              
            case "Fill in the Blanks":
              responses.push({
                questionsId: question.id,
                answerText: typeof answerValue === "string" ? answerValue : "",
                saved: 1,
              });
              break;
              
            case "Match the Following":
              if (Array.isArray(answerValue)) {
                const questionPairs = answerValue.map((pair) => [
                  pair.left,
                  pair.right,
                ]);
                responses.push({
                  questionsId: question.id,
                  questionPairs,
                  saved: 1,
                });
              }
              break;
          }
        }
      }

      const payload = {
        studentExamId: parseInt(studentAttempt),
        responses,
        finalSubmit: true,
      };

      console.log("Final Submission Payload:", payload);

      const response = await fetch(`${apiUrl}/exam/saveExamResponse`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Final submission failed");
      }

      // Clear all localStorage data for this exam
      for (const question of exam.examQuestions) {
        localStorage.removeItem(`${studentAttempt}_${question.id}`);
      }

      setSubmitted(true);
      
      Swal.fire({
        icon: "success",
        title: "Submitted!",
        text: "Your exam has been submitted successfully.",
        timer: 2000,
        showConfirmButton: false,
      });

      // Navigate to results page
      setTimeout(() => {
        router.push(`/exam/examresults/${studentAttempt}`);
      }, 2000);

    } catch (error) {
      console.error("Error during final submission:", error);
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "Failed to submit exam. Please check your connection and try again.",
      });
      setSubmitted(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Review Modal Component
  const ReviewModal = () => {
    if (!showReviewModal || !reviewStats) return null;

    const getPercentage = (value) =>
      reviewStats.total > 0
        ? ((value / reviewStats.total) * 100).toFixed(1)
        : 0;

    const getColorClasses = (color) => {
      const colors = {
        green: {
          bg: "bg-green-50",
          border: "border-green-100",
          text: "text-green-700",
          textDark: "text-green-800",
          progress: "bg-green-500",
        },
        yellow: {
          bg: "bg-yellow-50",
          border: "border-yellow-100",
          text: "text-yellow-700",
          textDark: "text-yellow-800",
          progress: "bg-yellow-500",
        },
        orange: {
          bg: "bg-orange-50",
          border: "border-orange-100",
          text: "text-orange-700",
          textDark: "text-orange-800",
          progress: "bg-orange-500",
        },
        red: {
          bg: "bg-red-50",
          border: "border-red-100",
          text: "text-red-700",
          textDark: "text-red-800",
          progress: "bg-red-500",
        },
      };
      return colors[color] || colors.green;
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6">
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
          {/* Header */}
          <div className="px-6 py-5 border-b bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
              Exam Summary
            </h2>
            <p className="text-sm opacity-90 mt-1">
              Review your responses before final submission
            </p>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  label: "Saved",
                  value: reviewStats.saved,
                  color: "green",
                },
                {
                  label: "Marked for Review",
                  value: reviewStats.markedForReview,
                  color: "yellow",
                },
                {
                  label: "Answered (Unsaved)",
                  value: reviewStats.answeredNotSaved,
                  color: "orange",
                },
                {
                  label: "Not Answered",
                  value: reviewStats.notAnswered,
                  color: "red",
                },
              ].map((item, i) => {
                const colors = getColorClasses(item.color);
                return (
                  <div
                    key={i}
                    className={`rounded-xl p-4 shadow-sm border ${colors.bg} ${colors.border}`}
                  >
                    <div className="flex justify-between items-center">
                      <span className={`text-sm font-medium ${colors.text}`}>
                        {item.label}
                      </span>
                      <span className={`text-lg font-bold ${colors.textDark}`}>
                        {item.value}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${colors.progress}`}
                        style={{ width: `${getPercentage(item.value)}%` }}
                      />
                    </div>

                    <p className="text-xs mt-2 text-gray-500">
                      {getPercentage(item.value)}% of total
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Questions List */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 text-gray-800">
                Question-wise Status
              </h3>

              <div className="rounded-xl border border-gray-200 bg-gray-50 divide-y divide-gray-200">
                {exam.examQuestions.map((question, index) => {
                  const status =
                    answerStatus[question.id] || AnswerStatus.NOT_ANSWERED;

                  let badgeColor = "";
                  let statusText = "";

                  switch (status) {
                    case AnswerStatus.SAVED:
                      badgeColor = "bg-green-100 text-green-700 border-green-200";
                      statusText = "Saved";
                      break;
                    case AnswerStatus.MARKED_FOR_REVIEW:
                      badgeColor = "bg-yellow-100 text-yellow-700 border-yellow-200";
                      statusText = "Marked for Review";
                      break;
                    case AnswerStatus.ANSWERED_NOT_SAVED:
                      badgeColor = "bg-orange-100 text-orange-700 border-orange-200";
                      statusText = "Answered (Unsaved)";
                      break;
                    default:
                      badgeColor = "bg-red-100 text-red-700 border-red-200";
                      statusText = "Not Answered";
                  }

                  return (
                    <div
                      key={question.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-white transition"
                    >
                      <div className="flex items-start sm:items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-sm font-semibold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-700 line-clamp-2">
                            {question.questionText || `Question ${index + 1}`}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {question.questionType} • {question.marks || 0} marks
                          </p>
                        </div>
                      </div>
                      <span
                        className={`mt-2 sm:mt-0 px-3 py-1.5 rounded-full text-xs font-medium border ${badgeColor}`}
                      >
                        {statusText}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-white border-t px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={() => setShowReviewModal(false)}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition font-medium"
            >
              Continue Exam
            </button>
            <button
              onClick={() => {
                setShowReviewModal(false);
                handleFinalSubmit();
              }}
              disabled={isLoading}
              className={`w-full sm:w-auto px-6 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition shadow-md font-medium flex items-center justify-center ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? (
                <>
                  <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></span>
                  Submitting...
                </>
              ) : (
                "Submit Exam"
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Time Expired View
  if (timeExpired) {
    const stats = calculateExamStats() || {
      total: 0,
      answered: 0,
      saved: 0,
      markedForReview: 0,
      answeredNotSaved: 0,
      notAnswered: 0,
    };
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-lg shadow-xl p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
              <IoTimeOutline className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Time's Up!
            </h2>
            <p className="text-gray-600 mb-6">
              Your exam has been automatically submitted as the allocated time
              has expired.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Questions Answered:</span>
                <span className="font-semibold text-gray-900">
                  {stats?.answered || 0}/{stats?.total || 0}
                </span>
              </div>
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <span className="text-green-600 bg-green-50 px-3 py-1.5 rounded-lg">
                    Saved: {stats?.saved || 0}
                  </span>
                  <span className="text-yellow-600 bg-yellow-50 px-3 py-1.5 rounded-lg">
                    Review: {stats?.markedForReview || 0}
                  </span>
                  <span className="text-orange-600 bg-orange-50 px-3 py-1.5 rounded-lg">
                    Unsaved: {stats?.answeredNotSaved || 0}
                  </span>
                  <span className="text-red-600 bg-red-50 px-3 py-1.5 rounded-lg">
                    Not Answered: {stats?.notAnswered || 0}
                  </span>
                </div>
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{
                      width: `${((stats?.answered || 0) / (stats?.total || 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Your responses have been recorded and will be evaluated.
              </p>
              <button
                onClick={() => {
                  const studentAttempt = localStorage.getItem("studentExamAttemptId");
                  router.push(`/exam/examresults/${studentAttempt}`);
                }}
                className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                View Results
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!hydrated || !exam || !currentQuestion) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading exam...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <ExamTimer
        duration={parseInt(examTime?.time) * 60}
        onTimeUp={handleTimeUp}
      />

      <div className="main_container px-4 py-8">
        <div className="flex flex-col lg:flex-row mt-6 gap-6">
          {/* Sidebar */}
          <div className="hidden xl:block xl:w-80 bg-white shadow-lg rounded-2xl flex flex-col max-h-full">
            <div className="p-4 border-b">
              <h3 className="font-semibold text-gray-900">
                Question Navigator
              </h3>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3">
              <div className="grid grid-cols-5 gap-3">
                {exam.examQuestions.map((question, index) => {
                  const isActive = question.id === currentQuestion?.id;
                  const status = getQuestionStatus(question.id);

                  return (
                    <div key={question.id} className="relative">
                      <button
                        onClick={() => handleQuestionSelection(question.id)}
                        className={`w-10 h-10 flex items-center justify-center text-sm font-medium rounded-lg border-2 transition-all
                          ${getQuestionStatusColor(question.id, isActive)}
                          hover:shadow-md hover:scale-105
                        `}
                      >
                        {index + 1}
                      </button>
                      {status === AnswerStatus.MARKED_FOR_REVIEW && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full border-2 border-white"></span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="p-4 border-t bg-gray-50 rounded-b-2xl">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Status Legend
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center">
                  <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                  <span className="text-gray-600">Saved</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></span>
                  <span className="text-gray-600">Review</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 rounded-full bg-orange-500 mr-2"></span>
                  <span className="text-gray-600">Unsaved</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 rounded-full border-2 border-gray-300 bg-white mr-2"></span>
                  <span className="text-gray-600">Pending</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Question Navigator */}
            <div className="block xl:hidden mb-4">
              <div className="bg-white shadow-lg rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">Questions</h3>
                  <button
                    onClick={handleShowReview}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center"
                  >
                    <MdPreview className="w-4 h-4 mr-1" />
                    View Summary
                  </button>
                </div>
                <div className="overflow-x-auto pb-2">
                  <div className="flex gap-2 min-w-max">
                    {exam.examQuestions.map((question, index) => {
                      const isActive = question.id === currentQuestion?.id;
                      return (
                        <button
                          key={question.id}
                          onClick={() => handleQuestionSelection(question.id)}
                          className={`flex-shrink-0 w-10 h-10 flex items-center justify-center text-sm font-medium rounded-lg border-2
                            ${getQuestionStatusColor(question.id, isActive)}
                          `}
                        >
                          {index + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Exam Info */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  {examTime?.examTitle && (
                    <h1 className="text-xl font-bold text-gray-900 mb-2">
                      {toPascalCaseWithSpaces(examTime?.examTitle)}
                    </h1>
                  )}
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="text-gray-600">
                      <span className="font-medium">Total Questions:</span>{" "}
                      {exam.noOfQuestions}
                    </span>
                    <span className="text-gray-600">
                      <span className="font-medium">Total Marks:</span>{" "}
                      {exam.marks}
                    </span>
                    <span className="text-gray-600">
                      <span className="font-medium">Pass Percentage:</span>{" "}
                      {exam.passingPercentage}%
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleShowReview}
                  className="px-4 py-2 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition flex items-center text-sm font-medium"
                >
                  <MdPreview className="w-4 h-4 mr-2" />
                  Exam Summary
                </button>
              </div>
            </div>

            {/* Sections */}
            <div className="mb-6">
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {sections.map((section) => {
                  const sectionQuestions = exam.examQuestions.filter(
                    (q) => q.sectionId === section.id,
                  );
                  const isComplete = sectionQuestions.every(
                    (q) =>
                      answerStatus[q.id] === AnswerStatus.SAVED ||
                      answerStatus[q.id] === AnswerStatus.MARKED_FOR_REVIEW,
                  );

                  return (
                    <button
                      key={section.id}
                      onClick={() => handleSectionChange(section.id)}
                      disabled={timeExpired}
                      className={`
                        px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition
                        ${
                          currentSection === section.id
                            ? "bg-blue-600 text-white shadow-md"
                            : isComplete
                              ? "bg-green-100 text-green-700 hover:bg-green-200"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }
                      `}
                    >
                      {section.name}
                      {isComplete && (
                        <FiCheckCircle className="inline-block ml-2 w-3 h-3" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Current Question */}
            {currentQuestion && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-4">
                <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                      Question {currentQuestionIndex + 1} of{" "}
                      {currentSectionQuestions.length}
                    </span>
                    <span className="px-3 py-1 bg-blue-50 rounded-full text-sm font-medium text-blue-700">
                      {currentQuestion.questionType}
                    </span>
                    {currentQuestion.marks && (
                      <span className="text-sm text-gray-600">
                        Marks: {currentQuestion.marks}
                      </span>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    getQuestionStatus(currentQuestion.id) === AnswerStatus.SAVED
                      ? "bg-green-100 text-green-700"
                      : getQuestionStatus(currentQuestion.id) === AnswerStatus.MARKED_FOR_REVIEW
                      ? "bg-yellow-100 text-yellow-700"
                      : getQuestionStatus(currentQuestion.id) === AnswerStatus.ANSWERED_NOT_SAVED
                      ? "bg-orange-100 text-orange-700"
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {getQuestionStatus(currentQuestion.id) === AnswerStatus.SAVED
                      ? "✓ Saved"
                      : getQuestionStatus(currentQuestion.id) === AnswerStatus.MARKED_FOR_REVIEW
                      ? "⚑ Review"
                      : getQuestionStatus(currentQuestion.id) === AnswerStatus.ANSWERED_NOT_SAVED
                      ? "⚠ Unsaved"
                      : "○ Not Answered"}
                  </span>
                </div>

                <div className="mb-6">
                  {currentQuestion.questionType === "Multiple Choice" && (
                    <MultipleChoiceQuestion
                      question={currentQuestion}
                      selectedAnswer={answers[currentQuestion.id]}
                      onAnswerSelect={handleMultipleChoiceAnswer}
                    />
                  )}
                  {currentQuestion.questionType === "Match the Following" && (
                    <MatchingQuestion
                      question={currentQuestion}
                      onAnswerSelect={handleMatchingAnswer}
                      selectedAnswer={answers[currentQuestion.id] || []}
                    />
                  )}
                  {currentQuestion.questionType === "Fill in the Blanks" && (
                    <FillInTheBlanksQuestion
                      question={currentQuestion}
                      selectedAnswer={answers[currentQuestion.id] || []}
                      onAnswerChange={handleFillTheBlankAnswer}
                    />
                  )}
                  {currentQuestion.questionType === "Descriptive" && (
                    <DescriptiveQuestion
                      question={currentQuestion}
                      selectedAnswer={answers[currentQuestion.id] || ""}
                      onAnswerChange={handleDescriptiveAnswer}
                    />
                  )}
                </div>

                {/* Action Buttons with Visual Feedback */}
                <div className="flex flex-wrap gap-3 pt-4 border-t">
                  <div className="relative">
                    <button
                      onClick={() => handleSaveAnswer(currentQuestion.id)}
                      disabled={
                        !hasValidAnswer(answers[currentQuestion.id]) ||
                        isLoading ||
                        timeExpired ||
                        getQuestionStatus(currentQuestion.id) === AnswerStatus.SAVED
                      }
                      className={`
                        flex items-center px-5 py-2.5 rounded-md text-sm font-medium transition relative
                        ${
                          getQuestionStatus(currentQuestion.id) === AnswerStatus.SAVED
                            ? "bg-green-100 text-green-700 cursor-default"
                            : !hasValidAnswer(answers[currentQuestion.id]) || isLoading || timeExpired
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-blue-600 text-white hover:bg-blue-700"
                        }
                      `}
                    >
                      <TfiSave className="w-4 h-4 mr-2" />
                      {getQuestionStatus(currentQuestion.id) === AnswerStatus.SAVED
                        ? "Saved"
                        : "Save Answer"}
                    </button>
                    {actionFeedback[currentQuestion.id]?.type === "success" && (
                      <span className="absolute -top-8 left-0 px-2 py-1 bg-green-500 text-white text-xs rounded shadow-lg animate-fade-in-out">
                        {actionFeedback[currentQuestion.id].message}
                      </span>
                    )}
                    {actionFeedback[currentQuestion.id]?.type === "error" && 
                     actionFeedback[currentQuestion.id].message.includes("Save") && (
                      <span className="absolute -top-8 left-0 px-2 py-1 bg-red-500 text-white text-xs rounded shadow-lg animate-fade-in-out">
                        {actionFeedback[currentQuestion.id].message}
                      </span>
                    )}
                  </div>

                  <div className="relative">
                    <button
                      onClick={() => handleMarkForReview(currentQuestion.id)}
                      disabled={
                        !hasValidAnswer(answers[currentQuestion.id]) ||
                        isLoading ||
                        timeExpired ||
                        getQuestionStatus(currentQuestion.id) === AnswerStatus.MARKED_FOR_REVIEW
                      }
                      className={`
                        flex items-center px-5 py-2.5 rounded-md text-sm font-medium transition relative
                        ${
                          getQuestionStatus(currentQuestion.id) === AnswerStatus.MARKED_FOR_REVIEW
                            ? "bg-yellow-100 text-yellow-700 cursor-default"
                            : !hasValidAnswer(answers[currentQuestion.id]) || isLoading || timeExpired
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-yellow-600 text-white hover:bg-yellow-700"
                        }
                      `}
                    >
                      <IoAlertCircleOutline className="w-4 h-4 mr-2" />
                      {getQuestionStatus(currentQuestion.id) === AnswerStatus.MARKED_FOR_REVIEW
                        ? "Marked for Review"
                        : "Mark for Review"}
                    </button>
                    {actionFeedback[currentQuestion.id]?.type === "review" && (
                      <span className="absolute -top-8 left-0 px-2 py-1 bg-yellow-500 text-white text-xs rounded shadow-lg animate-fade-in-out">
                        {actionFeedback[currentQuestion.id].message}
                      </span>
                    )}
                    {actionFeedback[currentQuestion.id]?.type === "error" && 
                     actionFeedback[currentQuestion.id].message.includes("review") && (
                      <span className="absolute -top-8 left-0 px-2 py-1 bg-red-500 text-white text-xs rounded shadow-lg animate-fade-in-out">
                        {actionFeedback[currentQuestion.id].message}
                      </span>
                    )}
                  </div>

                  {hasValidAnswer(answers[currentQuestion.id]) && (
                    <div className="relative">
                      <button
                        onClick={() => handleClearAnswer(currentQuestion.id)}
                        disabled={isLoading || timeExpired}
                        className="flex items-center px-5 py-2.5 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition text-sm font-medium"
                      >
                        <MdClear className="w-4 h-4 mr-2" />
                        Clear Answer
                      </button>
                      {actionFeedback[currentQuestion.id]?.type === "cleared" && (
                        <span className="absolute -top-8 left-0 px-2 py-1 bg-gray-600 text-white text-xs rounded shadow-lg animate-fade-in-out">
                          {actionFeedback[currentQuestion.id].message}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Unsaved Warning */}
                {unsavedChanges[currentQuestion.id] && (
                  <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-md flex items-start">
                    <TbAlertTriangle className="w-4 h-4 text-orange-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-orange-700">
                      You have unsaved changes. Please save your answer to prevent loss.
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Navigation Buttons with Visual Feedback */}
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={handlePreviousQuestion}
                disabled={
                  (isFirstQuestionInSection && isFirstSection) || timeExpired
                }
                className={`
                  flex items-center px-6 py-3 rounded-md text-sm font-medium transition
                  ${
                    (isFirstQuestionInSection && isFirstSection) || timeExpired
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }
                `}
              >
                <FaArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </button>

              {isLastQuestionInSection && isLastSection ? (
                <button
                  onClick={handleShowReview}
                  className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-sm font-medium"
                >
                  <BsSend className="w-4 h-4 mr-2" />
                  Review & Submit
                </button>
              ) : (
                <div className="relative">
                  <button
                    onClick={handleNextQuestion}
                    disabled={timeExpired}
                    className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-sm font-medium"
                  >
                    Next
                    <FaArrowRight className="w-4 h-4 ml-2" />
                  </button>
                  {actionFeedback[currentQuestion?.id]?.type === "warning" && (
                    <span className="absolute -top-8 right-0 px-2 py-1 bg-orange-500 text-white text-xs rounded shadow-lg whitespace-nowrap animate-fade-in-out">
                      {actionFeedback[currentQuestion.id].message}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <ReviewModal />

      <style jsx>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(10px); }
          15% { opacity: 1; transform: translateY(0); }
          85% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-10px); }
        }
        .animate-fade-in-out {
          animation: fadeInOut 2s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}