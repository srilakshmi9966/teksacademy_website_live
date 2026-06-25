import React from "react";
import { Clock, Laptop, Award } from "lucide-react";


export default function CourseDetailsUI() {
  return (
    <div className="container mx-auto px-4 lg:px-6 py-14 space-y-14 bg-[#fafafa] rounded-2xl">
      {/* COURSE DETAILS */}
      <div>
        <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Course Details
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Card */}
          <div className="bg-white shadow-md sm:bg-transparent md:shadow-none rounded-2xl p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-blue-50 text-[#2a619d] flex items-center justify-center">
              <Clock size={22} />
            </div>
            <div>
              <p className="text-base font-semibold">Duration</p>
              <p className="text-gray-600 text-base">6 Months</p>
            </div>
          </div>

          {/* Card */}
          <div className="bg-white shadow-md sm:bg-transparent md:shadow-none rounded-2xl p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-blue-50 text-[#2a619d] flex items-center justify-center">
              <Laptop size={22} />
            </div>
            <div>
              <p className="text-base font-semibold">Course Mode</p>
              <p className="text-gray-600 text-base">Online</p>
            </div>
          </div>


          {/* Card */}
          <div className="bg-white shadow-md sm:bg-transparent md:shadow-none rounded-2xl p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-blue-50 text-[#2a619d] flex items-center justify-center">
              <Award size={22} />
            </div>
            <div>
              <p className="text-base font-semibold">Certification</p>
              <p className="text-gray-600 text-sm leading-snug">
                From Vishlesan i-Hub IIT Patna
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MODULES */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
        {/* MODULE CARD */}
        <div className="bg-white rounded-[32px] border border-gray-200 px-6 sm:px-10 py-8">
          <div className="flex flex-wrap gap-2 items-center justify-between mb-6">
            <span className="px-4 py-1 text-sm rounded-full bg-[#2a619d] text-white relative bottom-11 left-8">
              Module 1
            </span>
            <span className="px-4 py-1 text-sm rounded-full bg-blue-100 text-[#2a619d]">
              6 Months & Live Sessions
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold mb-8">
            Machine Learning and Model Building (Data Science Focus)
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-1">Goal:</h4>
                <p className="text-base text-gray-600 leading-relaxed">
                  Develop, train, evaluate, and optimize machine learning models to solve real-world data-driven problems.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">What You’ll Learn:</h4>
                <ul className="list-disc pl-5 space-y-1 text-base text-gray-600">
                  <li>Machine learning fundamentals and problem framing</li>
                  <li>Supervised learning algorithms (Regression, Classification)</li>
                  <li>Unsupervised learning techniques (Clustering, Dimensionality Reduction)</li>
                  <li>Feature engineering and data preparation</li>
                  <li>Model evaluation, validation, and performance metrics</li>
                  <li>Handling imbalanced data and overfitting</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-1">Tools Used:</h4>
                <p className="text-base text-gray-600">
                  Python, NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn, Jupyter Notebook
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Projects:</h4>
                <ul className="list-disc pl-5 space-y-1 text-base text-gray-600">
                  <li>Predictive Analytics Model</li>
                  <li>Customer Segmentation using Clustering</li>
                  <li>Classification Model for Real-World Dataset</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Takeaway:</h4>
                <p className="text-base text-gray-600">
                  Gain hands-on experience in building reliable machine learning models and translating data into actionable insights using industry-standard techniques.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* DUPLICATE MODULE (kept as-is) */}
        {/* MODULE CARD */}
        <div className="bg-white rounded-[32px] border border-gray-200 px-6 sm:px-10 py-8">
          <div className="flex flex-wrap gap-2 items-center justify-between mb-6">
            <span className="px-4 py-1 text-sm rounded-full bg-[#2a619d] text-white relative bottom-11 left-8">
              Module 2
            </span>
            <span className="px-4 py-1 text-sm rounded-full bg-blue-100 text-[#2a619d]">
              6 Months & Live Sessions
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold mb-8">
            Full Stack Development and Modern Web Applications
          </h3>
          <br />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-1">Goal:</h4>
                <p className="text-base text-gray-600 leading-relaxed">
                  Design, develop, and deploy end-to-end web applications using modern frontend, backend technologies and Database management.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">What You’ll Learn:</h4>
                <ul className="list-disc pl-5 space-y-1 text-base text-gray-600">
                  <li>Frontend development with HTML, CSS, and JavaScript</li>
                  <li>Building responsive UIs using React</li>
                  <li>Backend development with Node.js and Express</li>
                  <li>REST API design and integration</li>
                  <li>Database management with MongoDB</li>
                  <li>Authentication and authorization workflows</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-1">Tools Used:</h4>
                <p className="text-base text-gray-600">
                  HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, Git, Postman
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Projects:</h4>
                <ul className="list-disc pl-5 space-y-1 text-base text-gray-600">
                  <li>Full Stack Web Application</li>
                  <li>User Authentication System</li>
                  <li>CRUD-Based Dashboard</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-1">Takeaway:</h4>
                <p className="text-base text-gray-600">
                  Build production-ready full stack applications with robust frontend interfaces and scalable backend architectures.                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DISABLED MODULES */}


      <div

        className="bg-gray-300 border border-gray-200 rounded-2xl px-6 py-4 flex items-center justify-between opacity-70"
      >
        <span className="font-medium text-gray-600">
          Backend Architecture, Databases, and APIs
        </span>
        <span className="text-sm text-center font-semibold bg-gray-400 px-3 py-1 rounded-full">
          6 Months
        </span>
      </div>


      <div

        className="bg-gray-300 border border-gray-200 rounded-2xl px-6 py-4 flex items-center justify-between opacity-70"
      >
        <span className="font-medium text-gray-600">
          Frontend Engineering and User Experience Design

        </span>
        <span className="text-sm text-center font-semibold bg-gray-400 px-3 py-1 rounded-full">
          6 Months
        </span>
      </div>
      <div

        className="bg-gray-300 border border-gray-200 rounded-2xl px-6 py-4 flex items-center justify-between opacity-70"
      >
        <span className="font-medium text-gray-600">
          Data Analysis, Visualization, and Insights
        </span>
        <span className="text-sm text-center font-semibold bg-gray-400 px-3 py-1 rounded-full">
          6 Months
        </span>
      </div>
    </div>
  );
}

