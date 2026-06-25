'use client';

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Phone, ChevronRight, Sparkles, User, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileOtpField } from "@/app/components/OtpVerification";
import { useToast } from "@/hooks/use-toast";
import { coursesList } from "@/data/coursesData";

const STORAGE_KEY = "teks_chat_v1";
const PROFILE_KEY = "teks_chat_profile_v1";
const CHATBOT_SOURCE_ID = "63";

const WHATSAPP = "https://api.whatsapp.com/send/?phone=916305475057&text&type=phone_number&app_absent=0";
const PHONE = "tel:18001204748";

const mainActions = [
  { label: "🎯 Find My Course", next: "find" },
  { label: "📚 View Courses", next: "courses" },
  { label: "💼 Placement Info", next: "placements" },
  { label: "📥 Download Brochure", next: "brochure" },
];

const gatedGreet = () => ({
  id: crypto.randomUUID(),
  role: "bot",
  text: "Welcome to Teks Academy! I'm here to help you",
});

const greet = (name) => ({
  id: crypto.randomUUID(),
  role: "bot",
  text: `Hi ${name ? name.split(" ")[0] : "there"} 👋 Welcome to Teks Academy! I'm here to help you find the right course.`,
  actions: mainActions,
});

const buildBrochure = (course) =>
  `Teks Academy - ${course.shortTitle} Brochure\n\n${course.tagline}\n\nDuration: ${course.duration}\nLevel: ${course.level}\nMode: ${course.mode.join(", ")}\nFee: ${course.price}\n\nOverview\n${course.description}\n\nWhat you will learn\n${course.highlights.map((h) => `- ${h}`).join("\n")}\n\nCurriculum\n${course.curriculum.map((m, i) => `${i + 1}. ${m.module}\n${m.topics.map((t) => `   - ${t}`).join("\n")}`).join("\n\n")}\n\nTools covered\n${course.tools.join(", ")}\n\nCareer roles\n${course.jobRoles.join(", ")}\n\nTalk to Teks Academy: 1800-120-4748`;

const validateContact = ({ name, email, phone }) => ({
  name: !name.trim()
    ? "Please enter the name"
    : /\d/.test(name)
      ? "Name should not contain numbers"
      : name.trim().length <= 3
        ? "Name must be at least 3 characters"
        : "",
  email: !email.trim()
    ? "Enter the email ID"
    : email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? "Enter a valid email ID"
      : "",
  phone: !/^\d{10}$/.test(phone) ? "Enter a valid 10-digit mobile number" : "",
});

const createCrmLead = async ({ name, email, phone, course = "" }) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL is not configured");

  const payload = { name, email, number: phone, course, source: CHATBOT_SOURCE_ID };
  const { status } = await axios.post(`${API_URL}/lead/create`, payload);
  if (status !== 201) throw new Error(`CRM lead create failed with status ${status}`);
  return payload;
};

const flow = {
  find: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Great! What's your background?",
      actions: [
        { label: "🎓 Student / Fresher", next: "find_interest" },
        { label: "💼 Working Professional", next: "find_interest" },
        { label: "🔄 Career Switcher", next: "find_interest" },
      ],
    },
  ],
  find_interest: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Which area excites you most?",
      actions: [
        { label: "💻 Coding & Web Dev", next: "rec_python" },
        { label: "📊 Data & AI", next: "rec_ds" },
        { label: "☁️ Cloud & DevOps", next: "rec_aws" },
        { label: "📱 Digital Marketing", next: "rec_dm" },
        { label: "🏗️ BIM / Design", next: "rec_bim" },
      ],
    },
  ],
  rec_python: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Perfect match! Try our Full-Stack Python or Java program — Django/Spring Boot + React, real projects, and 95% placement support.",
      link: { label: "View Full-Stack Python →", href: "/courses/best-full-stack-python-development-course-training-institute" },
      actions: [{ label: "Back to menu", next: "menu" }, { label: "View all courses", href: "/course" }],
    },
  ],
  rec_ds: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Excellent choice! Our Data Science program covers Python, ML, Power BI & GenAI with capstone projects.",
      link: { label: "View Data Science →", href: "/courses/best-data-science-course-training-institute" },
      actions: [{ label: "Back to menu", next: "menu" }, { label: "View all courses", href: "/course" }],
    },
  ],
  rec_aws: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Smart pick! AWS & DevOps with Docker, Kubernetes, Jenkins & Terraform — high-demand cloud roles await.",
      link: { label: "View AWS & DevOps →", href: "/courses/best-awsplusdevops-course-training-institute" },
      actions: [{ label: "Back to menu", next: "menu" }, { label: "View all courses", href: "/course" }],
    },
  ],
  rec_dm: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Creative + analytical? Our Digital Marketing program covers SEO, Google Ads, Meta Ads, Analytics & GenAI tools.",
      link: { label: "View Digital Marketing →", href: "/courses/best-digital-marketing-course-training-institute" },
      actions: [{ label: "Back to menu", next: "menu" }, { label: "View all courses", href: "/course" }],
    },
  ],
  rec_bim: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Great for AEC careers! Learn Revit, Navisworks & BIM coordination with industry-aligned training.",
      link: { label: "View BIM Course →", href: "/courses/best-bim-building-information-modeling-course-training-institute" },
      actions: [{ label: "Back to menu", next: "menu" }, { label: "View all courses", href: "/course" }],
    },
  ],
  courses: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Browse 40+ courses across 10 domains — filtered, with curriculum & fees.",
      link: { label: "Open Courses →", href: "/course" },
      actions: [{ label: "Find My Course quiz", next: "find" }, { label: "Back to menu", next: "menu" }],
    },
  ],
  placements: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "✅ 12,000+ careers launched · 700+ hiring partners · Avg ₹6.4 LPA · Highest ₹24 LPA. Companies: TCS, Infosys, Accenture, IBM, Capgemini & more.",
      link: { label: "See Success Stories →", href: "/success-stories" },
      actions: [{ label: "Back to menu", next: "menu" }],
    },
  ],
  menu: () => [greet()],
};

export const Chatbot = () => {
  const { toast } = useToast();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showBrochure, setShowBrochure] = useState(false);

  const [profile, setProfile] = useState({ name: "", phone: "", email: "" });
  const [profileOtpVerified, setProfileOtpVerified] = useState(false);
  const [profileErrors, setProfileErrors] = useState({});

  const [brochureSearch, setBrochureSearch] = useState("");
  const [selectedBrochureCourse, setSelectedBrochureCourse] = useState(null);
  const [brochureError, setBrochureError] = useState("");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const [isProfileSaved, setIsProfileSaved] = useState(false);

  const scrollRef = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(PROFILE_KEY);
      if (!savedProfile) {
        setMessages([gatedGreet()]);
        setShowProfile(true);
        return;
      }
      const parsedProfile = JSON.parse(savedProfile);
      setProfile(parsedProfile);
      setIsProfileSaved(true);
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.length) setMessages(parsed);
        else setMessages([greet(parsedProfile.name)]);
      } else {
        setMessages([greet(parsedProfile.name)]);
      }
    } catch {
      setMessages([gatedGreet()]);
      setShowProfile(true);
    }
  }, []);

  useEffect(() => {
    if (messages.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
  }, [messages]);

  useEffect(() => {
    if (triggered.current) return;
    const timer = setTimeout(() => {
      if (!triggered.current && !open) {
        triggered.current = true;
        setUnread(1);
      }
    }, 10000);
    const onScroll = () => {
      const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (pct > 0.5 && !triggered.current && !open) {
        triggered.current = true;
        setUnread(1);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, showBrochure, open]);

  const handleAction = (next) => {
    const lastMessage = messages[messages.length - 1];
    const userLabel = lastMessage?.actions?.find((a) => a.next === next)?.label || next;
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text: userLabel }]);

    if (next === "brochure") {
      setBrochureSearch("");
      setSelectedBrochureCourse(null);
      setBrochureError("");
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "bot", text: "Type the course name to download the related brochure:" },
      ]);
      setShowBrochure(true);
      return;
    }

    setTyping(true);
    setTimeout(() => {
      const replies = flow[next]?.({ setStep: () => { } }) || [
        { id: crypto.randomUUID(), role: "bot", text: "Sorry, I didn't catch that. Try the menu below.", actions: mainActions },
      ];
      setMessages((m) => [...m, ...replies]);
      setTyping(false);
    }, 600);
  };

  const submitProfile = async (e) => {
    e.preventDefault();
    const cleanProfile = {
      name: profile.name.trim(),
      phone: profile.phone.trim().slice(0, 10),
      email: profile.email.trim(),
    };
    const nextErrors = validateContact(cleanProfile);
    setProfileErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      toast({ title: "Please enter valid name, phone and email", variant: "destructive" });
      return;
    }
    if (!profileOtpVerified) {
      setProfileErrors((prev) => ({ ...prev, phone: "Please verify OTP" }));
      toast({ title: "Please verify OTP", variant: "destructive" });
      return;
    }

    let leadPayload;
    try {
      leadPayload = await createCrmLead({ ...cleanProfile, course: "Chatbot" });
    } catch (error) {
      console.error(error);
      toast({ title: "Lead submission failed", description: "Please try again.", variant: "destructive" });
      return;
    }

    localStorage.setItem(PROFILE_KEY, JSON.stringify(cleanProfile));
    setProfile(cleanProfile);
    setIsProfileSaved(true);
    setBrochureError("");
    setShowProfile(false);
    setMessages((m) => [
      ...m,
      { id: crypto.randomUUID(), role: "user", text: `${cleanProfile.name} · ${cleanProfile.phone} · ${cleanProfile.email}` },
      greet(cleanProfile.name),
    ]);
    const leads = JSON.parse(localStorage.getItem("teks_leads") || "[]");
    leads.push({ ...leadPayload, ts: new Date().toISOString() });
    localStorage.setItem("teks_leads", JSON.stringify(leads));

    router.push("/thankyou");
  };

  const brochureMatches = coursesList.filter((course) => {
    const query = brochureSearch.trim().toLowerCase();
    if (!query) return false;
    return [course.shortTitle, course.title, course.slug].join(" ").toLowerCase().includes(query);
  });

  const exactMatch = coursesList.find((course) => {
    const query = brochureSearch.trim().toLowerCase();
    return (
      course.shortTitle.toLowerCase() === query ||
      course.title.toLowerCase() === query ||
      course.slug.toLowerCase() === query
    );
  });

  const matchedCourse = selectedBrochureCourse || exactMatch || null;
  const canDownloadBrochure = Boolean(matchedCourse);

  const downloadBrochure = (e) => {
    e.preventDefault();
    const course = matchedCourse;
    if (!course) {
      setBrochureError("Please select a course first.");
      return;
    }
    if (!isProfileSaved && !profileOtpVerified) {
      setBrochureError("Please fill the form and complete OTP verification first, then download the brochure.");
      setShowProfile(true);
      return;
    }
    setBrochureError("");
    if (course.brochureLink) {
      window.open(course.brochureLink, "_blank", "noopener,noreferrer");
    } else {
      const blob = new Blob([buildBrochure(course)], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `teks-academy-${course.slug}-syllabus.txt`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }
    setShowBrochure(false);
    setMessages((m) => [
      ...m,
      { id: crypto.randomUUID(), role: "user", text: course.shortTitle },
      {
        id: crypto.randomUUID(),
        role: "bot",
        text: `${course.shortTitle} syllabus brochure is opening now. 📄`,
        actions: mainActions,
      },
    ]);
  };

  const openChat = () => {
    setOpen(true);
    setUnread(0);
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={openChat}
            aria-label="Open chat"
            className="fixed bottom-24 right-4 lg:bottom-6 lg:right-6 z-[60] h-14 w-14 rounded-full bg-[#2a619d] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          >
            <MessageCircle className="h-6 w-6" />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unread}
              </span>
            )}
            <span className="absolute inset-0 rounded-full bg-blue-500/30 animate-ping" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed inset-x-0 bottom-0 lg:bottom-6 lg:right-6 lg:left-auto lg:inset-x-auto z-[60] w-full lg:w-[400px] h-[100dvh] lg:h-[600px] lg:max-h-[80vh] flex flex-col bg-white text-gray-900 lg:rounded-3xl shadow-xl border border-gray-200 overflow-hidden [color-scheme:light]"
          >
            {/* Header */}
            <div className="bg-[#2a619d] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold text-sm">Teks Academy Assistance</div>
                  <div className="text-xs text-white/80 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" /> Online
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Minimize"
                  className="h-8 w-8 rounded-full hover:bg-white/15 flex items-center justify-center lg:hidden"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="h-8 w-8 rounded-full hover:bg-white/15 flex items-center justify-center"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 text-gray-900">
              {messages.map((m) => (
                <div key={m.id} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "bot" && (
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="h-4 w-4 text-blue-600" />
                    </div>
                  )}
                  <div className="max-w-[80%] space-y-2">
                    <div
                      className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user"
                          ? "bg-blue-600 text-white rounded-tr-sm"
                          : "bg-white text-gray-900 border border-gray-200 rounded-tl-sm"
                        }`}
                    >
                      {m.text}
                    </div>
                    {m.link && (
                      <a
                        href={m.link.href}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                      >
                        {m.link.label}
                      </a>
                    )}
                    {m.actions && m.role === "bot" && (
                      <div className="flex flex-wrap gap-1.5">
                        {m.actions.map((a) =>
                          a.href ? (
                            <a
                              key={a.href + a.label}
                              href={a.href}
                              className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 hover:bg-blue-600 hover:text-white transition-colors border border-gray-200"
                            >
                              {a.label}
                            </a>
                          ) : (
                            <button
                              key={a.next + a.label}
                              onClick={() => handleAction(a.next)}
                              className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 hover:bg-blue-600 hover:text-white transition-colors border border-gray-200"
                            >
                              {a.label}
                            </button>
                          )
                        )}
                      </div>
                    )}
                  </div>
                  {m.role === "user" && (
                    <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4 text-gray-600" />
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="flex gap-2 justify-start">
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-3.5 py-3 flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              {/* Profile Form – labels removed, only placeholders */}
              {showProfile && (
                <motion.form
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={submitProfile}
                  className="bg-white text-gray-900 border border-gray-200 rounded-2xl p-3 space-y-2 shadow-sm"
                >
                  <div className="w-full relative mt-4">
                    <input
                      id="profileName"
                      type="text"
                      className="border shadow-sm text-[#6C727F] bg-white w-[98%] rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
                      placeholder="Enter your full name"
                      value={profile.name}
                      onChange={(e) => {
                        setProfile({ ...profile, name: e.target.value });
                        setProfileErrors((prev) => ({ ...prev, name: "" }));
                      }}
                      maxLength={80}
                    />
                    <label
                      htmlFor="profileName"
                      className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                    >
                      Full Name <span className="text-red-600 text-md">*</span>
                    </label>
                    <div className="text-red-600 min-h-4 text-xs ml-3">
                      {profileErrors.name}
                    </div>
                  </div>

                  <div className="w-full relative mt-3">
                    <input
                      id="profileEmail"
                      type="email"
                      className="border shadow-sm text-[#6C727F] bg-white w-[98%] rounded-lg px-3.5 py-3 text-sm focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer placeholder-[#6C727F]"
                      placeholder="Enter your email address"
                      value={profile.email}
                      onChange={(e) => {
                        setProfile({ ...profile, email: e.target.value });
                        setProfileErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      maxLength={120}
                    />
                    <label
                      htmlFor="profileEmail"
                      className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 bg-white peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]"
                    >
                      Email <span className="text-red-600 text-md">*</span>
                    </label>
                    <div className="text-red-600 min-h-4 text-xs ml-3">
                      {profileErrors.email}
                    </div>
                  </div>
                  <MobileOtpField
                    value={profile.phone}
                    onChange={(e) => {
                      setProfile((prev) => ({ ...prev, phone: e.target.value.slice(0, 10) }));
                      setProfileOtpVerified(false);
                      setProfileErrors((prev) => ({ ...prev, phone: "" }));
                    }}
                    onVerified={setProfileOtpVerified}
                    error={profileErrors.phone}
                  />
                  <Button type="submit" className="w-full cursor-pointer bg-[#FE543D] text-white py-5 rounded-lg shadow transition">
                    <Send className="h-4 w-3.5 mr-1.5" /> Start chat
                  </Button>
                </motion.form>
              )}

              {/* Brochure Form – labels removed */}
              {showBrochure && (
                <motion.form
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={downloadBrochure}
                  className="bg-white text-gray-900 border border-gray-200 rounded-2xl p-3 space-y-2 shadow-sm"
                >
                  <input
                    type="search"
                    placeholder="Type course name (e.g. Python, Java, Data Science)"
                    value={brochureSearch}
                    onChange={(e) => {
                      setBrochureSearch(e.target.value);
                      setSelectedBrochureCourse(null);
                      setBrochureError("");
                    }}
                    className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />

                  {brochureSearch.trim().length > 0 && !selectedBrochureCourse && (
                    <div className="max-h-56 overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                      {brochureMatches.length > 0 ? (
                        <div className="divide-y divide-gray-200">
                          {brochureMatches.map((course) => (
                            <button
                              key={course.slug}
                              type="button"
                              onClick={() => {
                                setBrochureSearch(course.shortTitle);
                                setSelectedBrochureCourse(course);
                                setBrochureError("");
                              }}
                              className="w-full text-left px-3 py-3 text-sm text-gray-700 hover:bg-blue-50"
                            >
                              <div className="font-medium">{course.shortTitle}</div>
                              {/* <div className="text-xs text-gray-400">{course.tagline}</div> */}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="p-3 text-sm text-red-700">
                          No matching course found. Please enter a valid course name.
                        </div>
                      )}
                    </div>
                  )}

                  {!brochureSearch.trim().length && (
                    <div className="text-sm text-gray-500">
                      Enter the course name and select from suggestions to download the brochure.
                    </div>
                  )}

                  {brochureError && (
                    <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      {brochureError}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={!canDownloadBrochure}
                    className={`w-full py-5 rounded-lg shadow transition cursor-pointer ${canDownloadBrochure
                        ? "bg-[#FE543D] hover:bg-[#e04432] text-white"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                      }`}
                  >
                    <Send className="h-4 w-3.5 mr-1.5" />
                    {canDownloadBrochure ? "Download Brochure" : "Select a course to download"}
                  </Button>
                </motion.form>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 p-2.5 bg-white flex items-center gap-2">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
              <a
                href={PHONE}
                className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5" /> Call now
              </a>
              <button
                onClick={() => handleAction("menu")}
                className="px-3 py-2 rounded-lg text-xs font-semibold border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors inline-flex items-center gap-1"
                title="Reset to menu"
              >
                Menu <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
