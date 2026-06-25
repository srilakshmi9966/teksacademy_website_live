"use client";
import CustomForm from "@/app/components/Customform";
import React, { useState } from "react";
const Apply = () => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const validateForm = () => {
    let newErrors = {};
    formsStructure.forEach((field) => {
      if (field.isMandatory && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
      // Number validation (length check)
      if (field.name === "number" && field.validations?.length) {
        if (!formData[field.name] || formData[field.name].length !== field.validations.length) {
          newErrors[field.name] = `${field.label} must be ${field.validations.length} digits long`;
        }
      }
    });
    return newErrors;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    let validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
  };
  let formsStructure = [{ heading: "Please Fill Your Details" },
  { label: "Full Name", name: "Full Name", type: "text", tag: "input", isMandatory: true },
  { label: "Email", name: "email", type: "email", tag: "input", isMandatory: true },
  { label: "Contact Number", name: "Contact Number", type: "number", tag: "input", isMandatory: true, validations: { length: 10 } },
  { label: "Location", name: "Location", type: "text", tag: "input", isMandatory: true },
  { label: "Enrollment ID", name: "Enrollment ID", type: "text", tag: "input", isMandatory: false },
  { label: "Upload Resume", name: "Upload Resume", type: "file", tag: "input", isMandatory: true },
  ];
  return (
    <div>
      <div>
        <CustomForm
          formsStructure={formsStructure}
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          errors={errors}
        />
      </div>
    </div>
  );
};
export default Apply;
