import React, { useState } from "react";
import { useGlobalContext } from "../../Context/UserContext";
import {motion} from "framer-motion"

const SubmitReqForm = () => {
  const { setTabSelected } = useGlobalContext();
  const [selectedForm, setSelectedForm] = useState("");

  const handleSelectForm = (selected) => {
    setSelectedForm(selected);
  };

  const handleNavigate = (option) => {
    setTabSelected(option);
  };

  const formOptions = [
    {key: "Add Innovation", label: "Innovation"},
    {key: "Add Automation", label: "Automation"},
    {key: "Register AI Enthusiast", label: "AI Enthusiast"}
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0px 10px 25px rgba(145, 122, 255, 0.25)",
      }}
      whileTap={{ scale: 0.99 }}
      className="w-full h-full flex flex-col items-center justify-center p-10 bg-white rounded-2xl shadow-lg transition-transform duration-500"
    >
      {/* Heading */}
      <motion.h3
        className="text-[22px] font-semibold mb-6 bg-gradient-to-r from-[#8676ea] from-[20%] to-[#1C2A6E] to-[60%] bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
      >
        Request Type
      </motion.h3>

      {/* Buttons */}
      <motion.div
        className="flex gap-4 w-full max-w-sm"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15, delayChildren: 0.3 },
          },
        }}
      >
        {formOptions.map((option) => (
          <motion.button
            key={option.key}
            onClick={() => handleNavigate(option.key)}
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{
              scale: 1.08,
              boxShadow: "0px 8px 20px rgba(145, 122, 255, 0.4)",
              transition: { type: "spring", stiffness: 300, damping: 15 },
            }}
            whileTap={{ scale: 0.96 }}
            className={`border rounded-md p-3 text-sm font-medium transition-all duration-100 ${
              selectedForm === option.key
                ? "bg-gradient-to-r from-[#917AFF] to-[#1C2A6E] text-white shadow-md"
                : "border-gray-300 hover:border-[#917AFF] hover:bg-gray-50 text-gray-700"
            }`}
          >
            {option.label}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  
  );
};

export default SubmitReqForm;
