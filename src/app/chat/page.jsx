'use client';

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ChevronRight, Sparkles, User, Bot, Zap, BookOpen, Briefcase, Download, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { coursesList } from "@/data/coursesData";

// Constants
const STORAGE_KEY = "teks_chat_page_v1";
const WHATSAPP = "https://wa.me/911800120474?text=Hi%20Teks%20Academy%2C%20I%27d%20like%20to%20know%20more";

// Main Actions
const mainActions = [
  { label: "🎯 Find My Course", next: "find" },
  { label: "📚 View Courses", next: "courses" },
  { label: "💼 Placement Info", next: "placements" },
  { label: "📥 Download Brochure", next: "brochure" },
];

// Helper Functions
const greet = (name) => ({
  id: "g1",
  role: "bot",
  text: `Hi ${name ? name.split(" ")[0] : "there"} 👋 Welcome to Teks Academy! I'm here to help you find the right course.`,
  actions: mainActions,
});

const buildBrochure = (course) => `Teks Academy - ${course.shortTitle} Brochure\n\n${course.tagline}\n\nDuration: ${course.duration}\nLevel: ${course.level}\nMode: ${course.mode.join(", ")}\nFee: ${course.price}\n\nOverview\n${course.description}\n\nWhat you will learn\n${course.highlights.map((h) => `- ${h}`).join("\n")}\n\nCurriculum\n${course.curriculum.map((m, i) => `${i + 1}. ${m.module}\n${m.topics.map((t) => `   - ${t}`).join("\n")}`).join("\n\n")}\n\nTools covered\n${course.tools.join(", ")}\n\nCareer roles\n${course.jobRoles.join(", ")}\n\nTalk to Teks Academy: 1800-120-4748`;

// Chat Flow
const flow = {
  find: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Great! What's your background?",
      actions: [
        { label: "🎓 Student / Fresher", next: "find_interest", background: "Student / Fresher" },
        { label: "💼 Working Professional", next: "find_interest", background: "Working Professional" },
        { label: "🔄 Career Switcher", next: "find_interest", background: "Career Switcher" },
      ],
    },
  ],
  find_interest: ({ action } = {}) => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: action?.background
        ? `Got it, ${action.background}. Which area excites you most?`
        : "Which area excites you most?",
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
      link: { label: "View Full-Stack Python →", href: "/courses/full-stack-python" },
      actions: [{ label: "View all courses", href: "/course" }],
    },
  ],
  rec_ds: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Excellent choice! Our Data Science program covers Python, ML, Power BI & GenAI with capstone projects.",
      link: { label: "View Data Science →", href: "/courses/data-science" },
      actions: [{ label: "View all courses", href: "/course" }],
    },
  ],
  rec_aws: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Smart pick! AWS & DevOps with Docker, Kubernetes, Jenkins & Terraform — high-demand cloud roles await.",
      link: { label: "View AWS & DevOps →", href: "/courses/aws-devops" },
      actions: [{ label: "View all courses", href: "/course" }],
    },
  ],
  rec_dm: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Creative + analytical? Our Digital Marketing program covers SEO, Google Ads, Meta Ads, Analytics & GenAI tools.",
      link: { label: "View Digital Marketing →", href: "/courses/digital-marketing" },
      actions: [{ label: "View all courses", href: "/course" }],
    },
  ],
  rec_bim: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Great for AEC careers! Learn Revit, Navisworks & BIM coordination with industry-aligned training.",
      link: { label: "View BIM Course →", href: "/courses/bim" },
      actions: [{ label: "View all courses", href: "/course" }],
    },
  ],
  courses: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Browse 40+ courses across 10 domains — filtered, with curriculum & fees.",
      link: { label: "Open Courses →", href: "/course" },
      actions: [{ label: "Find My Course quiz", next: "find" }],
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
  fees: () => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Fees vary by course (₹15K–₹65K). EMI options available.",
      actions: [{ label: "View all courses", href: "/course" }],
    },
  ],
  menu: () => [greet()],
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
};

const messageVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 25,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
};

export default function ChatPage() {
  const [showBrochure, setShowBrochure] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(coursesList[0]?.slug || "");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  // Initialize chat
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.length) setMessages(parsed);
        else setMessages([greet()]);
      } else {
        setMessages([greet()]);
      }
    } catch {
      setMessages([greet()]);
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
  }, [messages]);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, showBrochure]);

  const handleAction = (actionOrNext) => {
    const next = typeof actionOrNext === "string" ? actionOrNext : actionOrNext.next;
    const lastMessage = messages[messages.length - 1];
    const selectedAction =
      typeof actionOrNext === "string"
        ? lastMessage?.actions?.find((a) => a.next === next)
        : actionOrNext;
    const userLabel = selectedAction?.label || next;
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text: userLabel }]);
    
    if (next === "brochure") {
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "bot", text: "Select a course to download the respective syllabus brochure:" },
      ]);
      setShowBrochure(true);
      return;
    }
    
    setTyping(true);
    setTimeout(() => {
      const replies = flow[next]?.({ action: selectedAction, selectedLabel: userLabel }) || [
        { id: crypto.randomUUID(), role: "bot", text: "Sorry, I didn't catch that. Try the menu below.", actions: mainActions },
      ];
      setMessages((m) => [...m, ...replies]);
      setTyping(false);
    }, 600);
  };

  const downloadBrochure = (e) => {
    e.preventDefault();
    const course = coursesList.find((c) => c.slug === selectedCourse) || coursesList[0];
    if (!course) return;
    const blob = new Blob([buildBrochure(course)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `teks-academy-${course.slug}-syllabus.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setShowBrochure(false);
    setMessages((m) => [
      ...m,
      { id: crypto.randomUUID(), role: "user", text: course.shortTitle },
      { id: crypto.randomUUID(), role: "bot", text: `${course.shortTitle} syllabus brochure is downloading now.`, actions: mainActions },
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white sticky top-0 z-50 shadow-lg"
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="h-12 w-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
            >
              <Bot className="h-6 w-6" />
            </motion.div>
            <div>
              <h1 className="text-xl font-bold">Teks Academy Assistant</h1>
              <p className="text-sm text-white/80 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                Online · replies instantly
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(WHATSAPP, "_blank")}
              className="text-white hover:bg-white/20"
            >
              <Headphones className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Quick Actions Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 shadow-md py-3 px-4"
      >
        <div className="max-w-4xl mx-auto flex flex-wrap gap-2 justify-center">
          {mainActions.map((action, index) => (
            <motion.button
              key={action.next}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleAction(action)}
              className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-full text-sm font-medium text-gray-700 dark:text-gray-200 hover:from-blue-100 hover:to-purple-100 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all shadow-sm border border-gray-200 dark:border-gray-600"
            >
              {action.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Chat Container */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700"
        >
          {/* Chat Messages */}
          <div
            ref={scrollRef}
            className="h-[60vh] lg:h-[500px] overflow-y-auto p-4 lg:p-6 space-y-4 bg-gray-50 dark:bg-gray-950"
          >
            <AnimatePresence>
              {messages.map((m, index) => (
                <motion.div
                  key={m.id}
                  variants={messageVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {m.role === "bot" && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-md"
                    >
                      <Sparkles className="h-5 w-5 text-white" />
                    </motion.div>
                  )}
                  <div className={`max-w-[80%] ${m.role === "user" ? "order-1" : ""}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-2xl shadow-sm ${
                        m.role === "user"
                          ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                          : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{m.text}</p>
                      {m.link && (
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={m.link.href}
                          className={`mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                            m.role === "user"
                              ? "bg-white/20 hover:bg-white/30 text-white"
                              : "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50"
                          }`}
                        >
                          {m.link.label}
                          <ChevronRight className="h-4 w-4" />
                        </motion.a>
                      )}
                    </motion.div>
                    {m.actions && (
                      <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mt-3 flex flex-wrap gap-2"
                      >
                        {m.actions.map((action) =>
                          action.href ? (
                            <motion.a
                              key={action.href + action.label}
                              variants={itemVariants}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              href={action.href}
                              className="px-3 py-2 bg-white dark:bg-gray-800 text-sm rounded-full border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all shadow-sm"
                            >
                              {action.label}
                            </motion.a>
                          ) : (
                            <motion.button
                              key={action.next + action.label}
                              variants={itemVariants}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleAction(action)}
                              className="px-3 py-2 bg-white dark:bg-gray-800 text-sm rounded-full border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all shadow-sm"
                            >
                              {action.label}
                            </motion.button>
                          )
                        )}
                      </motion.div>
                    )}
                  </div>
                  {m.role === "user" && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-md"
                    >
                      <User className="h-5 w-5 text-white" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            <AnimatePresence>
              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex gap-3"
                >
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 border border-gray-200 dark:border-gray-700">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
                          className="h-2 w-2 rounded-full bg-blue-500"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Brochure Form Modal */}
            <AnimatePresence>
              {showBrochure && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex gap-3"
                >
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700 max-w-md w-full">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">📥 Download Brochure</h3>
                    <form onSubmit={downloadBrochure} className="space-y-3">
                      <select
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
                      >
                        {coursesList.map((course) => (
                          <option key={course.slug} value={course.slug}>
                            {course.shortTitle}
                          </option>
                        ))}
                      </select>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-2.5 rounded-full font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                      >
                        <Download className="h-4 w-4" />
                        Download Now
                      </motion.button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Reply Input */}
          <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                className="flex-1"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const input = e.currentTarget.value;
                    if (input.trim()) {
                      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text: input }]);
                      setTyping(true);
                      setTimeout(() => {
                        setMessages((m) => [
                          ...m,
                          { id: crypto.randomUUID(), role: "bot", text: "Thanks for your message! Choose an option below or browse our courses.", actions: mainActions },
                        ]);
                        setTyping(false);
                      }, 800);
                      e.currentTarget.value = "";
                    }
                  }
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const input = document.querySelector('input[placeholder="Type a message..."]');
                  if (input?.value.trim()) {
                    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text: input.value }]);
                    setTyping(true);
                    setTimeout(() => {
                      setMessages((m) => [
                        ...m,
                        { id: crypto.randomUUID(), role: "bot", text: "Thanks for your message! Choose an option below or browse our courses.", actions: mainActions },
                      ]);
                      setTyping(false);
                    }, 800);
                    input.value = "";
                  }
                }}
                className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white flex items-center justify-center shadow-md"
              >
                <Send className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { icon: Zap, label: "12,000+", desc: "Careers Launched" },
            { icon: Briefcase, label: "700+", desc: "Hiring Partners" },
            { icon: BookOpen, label: "40+", desc: "Courses" },
            { icon: User, label: "6.4 LPA", desc: "Average Salary" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 text-center shadow-lg border border-gray-100 dark:border-gray-700"
            >
              <stat.icon className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{stat.label}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{stat.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
