import { InputNumber, Space } from 'antd';
import { Paperclip } from 'lucide-react';
import React from 'react'

const Enthusiasts = ({ formData, handleInputChange, handleEnthusiastSubmit, handleUpdateEnthusiast, isEdit }) => {
  console.log(formData)
  return (
    <div className=''>
      <h3 className="text-[20px] font-semibold inline-block gap-2 bg-gradient-to-r from-[#8676ea] from-[35%] to-[#1C2A6E] to-[65%] bg-clip-text text-transparent">
        Skill Registration Form
      </h3>
      <form onSubmit={(e) => {
        e.preventDefault();
        isEdit ? handleUpdateEnthusiast() : handleEnthusiastSubmit();
      }} className="flex flex-col gap-2 px-16">
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            1. Current skill sets and profile <span className="text-red-500">*</span>
          </label>
          <div className="w-full relative">
            <textarea
              name="skills_profile"
              value={formData.skills_profile}
              onChange={handleInputChange}
              maxLength={200}
              rows={3}
              placeholder="Describe your skills profile"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
                       <div className="absolute right-4 bottom-3 text-right text-xs text-gray-500 mt-1">
              {formData.skills_profile
                ? formData.skills_profile.length
                : 0}
              /200
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">2. Do you know any AI tools? <span className="text-red-500">*</span></label>
          <div className="w-full relative">
            <textarea
              name="ai_tools_known"
              value={formData.ai_tools_known}
              onChange={handleInputChange}
              maxLength={100}
              rows={3}
              placeholder="List AI tools you know"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
                     <div className="absolute right-4 bottom-3 text-right text-xs text-gray-500 mt-1">
              {formData.ai_tools_known
                ? formData.ai_tools_known.length
                : 0}
              /100
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">
            3. Have you done any automation using AI?
            <span className="text-red-500">*</span>
          </label>

          <div className="flex items-center gap-4 -mt-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="automation_experience"
                value="Yes"
                checked={formData.automation_experience === "Yes"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#6750A4] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">Yes</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="automation_experience"
                value="No"
                checked={formData.automation_experience === "No"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#6750A4] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">No</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className={`font-medium ${formData.automation_experience === "Yes" ? "text-gray-700" : "text-gray-400"}`}>4. Description of automation (if yes){formData.automation_experience === "Yes" && <span className="text-red-500">*</span>}</label>
          <div className="w-full relative">
            <textarea
              name="automation_description"
              value={formData.automation_experience === "Yes" ? formData.automation_description : formData.automation_description = ""}
              onChange={handleInputChange}
              rows={3}
              maxLength={250}
              disabled={formData.automation_experience === "Yes" ? false : true}
              placeholder="Describe automation experience"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
            <div className="absolute right-4 bottom-3 text-right text-xs text-gray-500 mt-1">
              {formData.automation_description
                ? formData.automation_description.length
                : 0}
              /250
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">
            5. Do you have any AI certification?
            <span className="text-red-500">*</span>
          </label>

          <div className="flex items-center gap-4 -mt-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="haveCertificate"
                value="Yes"
                checked={formData.haveCertificate === "Yes"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#6750A4] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">Yes</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="haveCertificate"
                value="No"
                checked={formData.haveCertificate === "No"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#6750A4] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">No</span>
            </label>
          </div>
        </div>
        
        {/* Certification */}
        <div className="flex flex-col gap-1">
          <label className={`font-medium ${formData.haveCertificate === "Yes" ? "text-gray-700" : "text-gray-400"}`}>
            6. Upload Certification {formData.haveCertificate === "Yes" && <span className="text-red-500">*</span>}
          </label>

          <div className="relative w-full">
            <input
              type="file"
              name="certificateFile"
              onChange={handleInputChange}
              accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.xls,.xlsx,.txt"              
              disabled={formData.haveCertificate === "Yes" ? false : true}
              className={`absolute inset-0 w-full h-full opacity-0 ${formData.haveCertificate === "Yes" ? "cursor-pointer": "cursor-default"} z-10`}
            />
            <div className={`flex items-center justify-between border border-gray-300 rounded-md p-2 text-sm  focus-within:ring-2 focus-within:ring-indigo-500`}>
              <span className="text-gray-400 truncate">
                {formData?.haveCertificate === "Yes" ?  formData?.certificateFile?.name || formData?.certificateFile || "Attach Your Certificate Here" : "Attach Your Certificate Here" }
              </span>
              <Paperclip size={18} className='text-neutral-500' />
            </div>
          </div>

        </div>

        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">7. Time you can contribute daily(In hrs) <span className="text-red-500">*</span></label>
          <input
            type="number"
            name="time_available_daily"
            value={formData.time_available_daily}
            onChange={(e) => {
              let val = e.target.value;
              if (val === "") {
                handleInputChange(e);
                return;
              }
              let num = Number(val);
              if (num < 1) num = 1;
              if (num > 24) num = 24;

              handleInputChange({ target: { name: "time_available_daily", value: num } });
            }}
            step="1"
            min="1"
            max="24"
            onKeyDown={(e) => {
              if (e.key === "." || e.key === "e" || e.key === "-") {
                e.preventDefault();
              }
            }}
            placeholder="e.g., 2"
            className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">
            8. AI Expertise Level
            <span className="text-red-500">*</span>
          </label>

          <div className="flex items-center gap-4 -mt-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="expertise_level"
                value="Entry"
                checked={formData.expertise_level === "Entry"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#6750A4] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">Entry</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="expertise_level"
                value="Intermediate"
                checked={formData.expertise_level === "Intermediate"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#6750A4] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">Intermediate</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="expertise_level"
                value="Expert"
                checked={formData.expertise_level === "Expert"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#6750A4] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">Expert</span>
            </label>
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <button
            type='submit'
            className="w-28 px-4 py-2 text-white text-sm rounded-md shadow transition hover:opacity-90"
            style={{
              background: "linear-gradient(to right, #917AFF, #1C2A6E)",
            }}
          >
            {isEdit ? "Update" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Enthusiasts
