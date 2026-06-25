import React from "react";
import { IoStar } from "react-icons/io5";
const CustomForm = ({ formsStructure, formData, setFormData, handleSubmit, errors, setformErrors }) => {
  const handleChange = (e, field) => {
    setFormData((prev) => ({ ...prev, [field.name]: e.target.value }));
  };
  return (
    <form onSubmit={handleSubmit} className="mt-6 border border-blue-100 w-fit p-3 mb-4 ">
      {formsStructure.map((field, index) => (
        <div key={index} className="mb-3  relative  ">
          {field.heading && <h3 className="text-3xl text-[#ff7b6a]"><b>{field.heading}</b></h3>}
          {field.paragraph && <h6 >{field.paragraph}</h6>}
          <label className="text-xs text-black font-medium px-1 absolute left-2.5 -top-2.5 mt-4 bg-white peer-focus:text-xs peer-focus:text-blue-400 cursor-text truncate max-w-[calc(100%-18px)]">
            {field.label}
            {field.isMandatory && <IoStar className="text-[6px]  text-red-500 float-right mt-1.5" />}
          </label>
          {field.tag === "input" && (
            <input
              type={field.type || "text"}
              name={field.name}
              value={formData[field.name] || ""}
              onChange={(e) => handleChange(e, field)}
              className="form-control border shadow-sm  text-[#6C727F] w-full rounded-lg px-3.5 mt-4 py-3 text-sm focus:ring-blue-400 
               cursor-text outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white
                focus:border-transparent transition-all peer placeholder-[#6C727F] "
            //   required={field.isMandatory}
            />
          )}
          {field.tag === "textarea" && (
            <textarea
              name={field.name}
              value={formData[field.name] || ""}
              onChange={(e) => handleChange(e, field)}
              className="form-control "
            //   required={field.isMandatory}
            ></textarea>
          )}
          {field.tag === "select" && (
            <select
              name={field.name}
              value={formData[field.name] || ""}
              onChange={(e) => handleChange(e, field)}
              className="form-control border mb-4 shadow-sm bg-white w-full rounded-lg px-3.5 py-3 text-sm text-[#6C727F] focus:ring-blue-400 outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-white focus:border-transparent transition-all peer"
            //   required={field.isMandatory}
            >
              <option value="">Select {field.label}</option>
              {field.options.map((option, idx) => (
                <option key={idx} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
          {errors[field.name] && <div className="text-red-500 text-sm">{errors[field.name]}</div>}
        </div>
      ))}
      <button type="submit" className="btn btn-primary w-full cursor-not-allowed  bg-[#ff7b6a]  hover:bg-white hover:text-black text-white py-3 rounded shadow transition">
        Submit
      </button>
    </form>
  );
};
export default CustomForm;
