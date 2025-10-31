import { Paperclip } from 'lucide-react'
import React from 'react'
import {motion} from "framer-motion"
import { useState } from "react";


const InnovationForm = ({ formData, handleInputChange, handleInnovationSubmit, handleUpdateInnovation, isEdit }) => {
  console.log(formData)

 const [focusedField, setFocusedField] = useState(null);

  // --- Variants for animation ---
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.12,
      },
    },
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  // --- Glow & scale effect ---
  const focusGlow = (name, isError = false, isFilled = false) => {
    if (focusedField === name) {
      return {
        scale: 1.02,
        boxShadow: isError
          ? "0 0 12px rgba(239,68,68,0.35)" // red glow
          : "0 0 12px rgba(145,122,255,0.4)", // indigo glow
      };
    } else if (isFilled) {
      return { scale: 1, boxShadow: "0 0 6px rgba(59,130,246,0.25)" }; // blue subtle glow when filled
    }
    return { scale: 1, boxShadow: "0 0 0 rgba(0,0,0,0)" };
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      whileHover={{
        scale: 1.01,
        boxShadow: "0 8px 30px rgba(145, 122, 255, 0.25)",
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white p-8 rounded-2xl shadow-lg"
    >
      <motion.h3
        className="text-[20px] font-semibold inline-block mb-4 bg-gradient-to-r from-[#8676ea] from-[20%] to-[#1C2A6E] to-[60%] bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Innovation Form
      </motion.h3>

      <motion.form
        onSubmit={(e) => {
          e.preventDefault();
          isEdit ? handleUpdateInnovation() : handleInnovationSubmit();
        }}
        className="flex flex-col gap-3 px-8"
      >
        {/* 1. Name of the Idea */}
        <motion.div variants={fieldVariants} className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            1. Name of the Innovation Idea <span className="text-red-500">*</span>
          </label>
          <motion.div
            animate={focusGlow("idea_name", false, formData.idea_name)}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative rounded-md"
          >
            <input
              type="text"
              name="idea_name"
              maxLength={70}
              value={formData.idea_name || ""}
              onChange={handleInputChange}
              onFocus={() => setFocusedField("idea_name")}
              onBlur={() => setFocusedField(null)}
              placeholder="e.g., AI Assistant"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none"
            />
            <div className="absolute right-4 bottom-3 text-xs text-gray-500">
              {formData.idea_name?.length || 0}/70
            </div>
          </motion.div>
        </motion.div>

        {/* 2. Describe Idea */}
        <motion.div variants={fieldVariants} className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            2. Describe your idea or concept and technology (250 letters){" "}
            <span className="text-red-500">*</span>
          </label>
          <motion.div
            animate={focusGlow(
              "idea_description",
              false,
              formData.idea_description
            )}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative rounded-md"
          >
            <textarea
              name="idea_description"
              value={formData.idea_description || ""}
              onChange={handleInputChange}
              onFocus={() => setFocusedField("idea_description")}
              onBlur={() => setFocusedField(null)}
              rows={3}
              maxLength={250}
              placeholder="Describe your idea..."
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none resize-none"
            />
            <div className="absolute right-4 bottom-3 text-xs text-gray-500">
              {formData.idea_description?.length || 0}/250
            </div>
          </motion.div>
        </motion.div>

        {/* 3. Target Audience */}
        <motion.div variants={fieldVariants} className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            3. Who are the customers or target audience?{" "}
            <span className="text-red-500">*</span>
          </label>
          <motion.div
            animate={focusGlow("target_audience", false, formData.target_audience)}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative rounded-md"
          >
            <input
              type="text"
              name="target_audience"
              value={formData.target_audience || ""}
              onChange={handleInputChange}
              onFocus={() => setFocusedField("target_audience")}
              onBlur={() => setFocusedField(null)}
              maxLength={100}
              placeholder="e.g., IT professionals"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none"
            />
            <div className="absolute right-4 bottom-3 text-xs text-gray-500">
              {formData.target_audience?.length || 0}/100
            </div>
          </motion.div>
        </motion.div>

        {/* 4. Tried Before */}
        <motion.div variants={fieldVariants} className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">
            4. Has this idea been tried before?{" "}
            <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-4 -mt-1">
            {["Yes", "No"].map((val) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tried_before"
                  value={val}
                  checked={formData.tried_before === val}
                  onChange={handleInputChange}
                  className="w-4 h-4 accent-[#6750A4]"
                />
                <span className="text-sm text-gray-700">{val}</span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* 5. Reference Link */}
        <motion.div variants={fieldVariants} className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            5. Any reference links?
          </label>
          <motion.div
            animate={focusGlow("reference_links", false, formData.reference_links)}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <input
              type="text"
              name="reference_links"
              value={formData.reference_links || ""}
              onChange={handleInputChange}
              onFocus={() => setFocusedField("reference_links")}
              onBlur={() => setFocusedField(null)}
              placeholder="e.g., https://example.com"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none"
            />
          </motion.div>
        </motion.div>

        {/* 6. Upload Documents */}
        <motion.div variants={fieldVariants} className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            6. Upload Supporting Documents{" "}
            <span className="text-red-500">*</span>
          </label>
          <motion.div
            animate={focusGlow("upload_path", false, formData.upload_path)}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative rounded-md"
          >
            <input
              type="file"
              name="upload_path"
              onChange={handleInputChange}
              onFocus={() => setFocusedField("upload_path")}
              onBlur={() => setFocusedField(null)}
              accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.xls,.xlsx,.txt"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex items-center justify-between border border-gray-300 rounded-md p-2 text-sm bg-white">
              <span className="text-gray-400 truncate">
                {formData?.upload_path?.name ||
                  formData?.upload_path ||
                  "Attach Your File Here"}
              </span>
              <Paperclip size={18} className="text-neutral-500" />
            </div>
          </motion.div>
        </motion.div>

        {/* 7. Implementation Team */}
        <motion.div variants={fieldVariants} className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">
            7. Would you like to be part of the implementation team?{" "}
            <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-4 -mt-1">
            {["Yes", "No"].map((val) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="join_implementation_team"
                  value={val}
                  checked={formData.join_implementation_team === val}
                  onChange={handleInputChange}
                  className="w-4 h-4 accent-[#6750A4]"
                />
                <span className="text-sm text-gray-700">{val}</span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Submit Button */}
        <motion.div variants={fieldVariants} className="flex justify-end mt-4">
          <motion.button
            whileHover={{
              scale: 1.06,
              boxShadow: "0 5px 15px rgba(145, 122, 255, 0.3)",
            }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="w-28 px-4 py-2 text-white text-sm rounded-md shadow transition"
            style={{
              background: "linear-gradient(to right, #917AFF, #1C2A6E)",
            }}
          >
            {isEdit ? "Update" : "Submit"}
          </motion.button>
        </motion.div>
      </motion.form>
    </motion.div>
  );
};

export default InnovationForm
