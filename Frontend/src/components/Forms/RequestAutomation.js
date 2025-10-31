import { Paperclip } from 'lucide-react'
import React from 'react'

const RequestAutomation = ({ formData, handleInputChange, handleAutomationSubmit, handleUpdateAutomation, isEdit }) => {
console.log(formData)
  return (
    <div className=''>
      <h3 className="text-[20px] font-semibold inline-block bg-gradient-to-r from-[#8676ea] from-[35%] to-[#1C2A6E] to-[65%] bg-clip-text text-transparent">
        Process Automation Form
      </h3>
      <form onSubmit={(e) => {
        e.preventDefault();
        isEdit ? handleUpdateAutomation() : handleAutomationSubmit();
      }} className="flex flex-col gap-2 px-16">

        {/* Process Description */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            1. Automation process name <span className="text-red-500">*</span>
          </label>
          <div className="w-full relative">
              <input
              type="text"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              name="process_name"
              maxLength={70}
              placeholder='Name your process Automation'
              value={formData.process_name}
              onChange={handleInputChange}
              id="" />
              <div className="absolute right-4 bottom-3 text-right text-xs text-gray-500 mt-1">
              {formData.process_name
                ? formData.process_name.length
                : 0}
              /70
            </div>
          </div>
        </div>

        {/* Process Description */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            2. Process to be automated. (250 letters) <span className="text-red-500">*</span>
          </label>
          <div className="w-full relative">
            <textarea
              name="process_description"
              value={formData.process_description}
              onChange={handleInputChange}
              rows={3}
              maxLength={250}
              placeholder="Describe your process"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
            <div className="absolute right-4 bottom-3 text-right text-xs text-gray-500 mt-1">
              {formData.process_description
                ? formData.process_description.length
                : 0}
              /250
            </div>
          </div>
        </div>



        {/* Request For */}
        <div className="flex flex-col gap-1 ">
          <label className="font-medium text-gray-700 -mb-1">
            3. This request is for <span className="text-red-500">*</span>
          </label>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="request_for"
                value="Internal"
                checked={formData.request_for === "Internal"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#7a65b6] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">Internal</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="request_for"
                value="Client"
                checked={formData.request_for === "Client"}
                onChange={handleInputChange}
                className="w-4 h-4 accent-[#7a65b6] focus:ring-[#6750A4]"
              />
              <span className="text-sm text-gray-700">Client</span>
            </label>
          </div>

        </div>

        {/* Manual Effort Hours */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">4. Current manual effort per month (in hours) <span className="text-red-500">*</span></label>
          <input
            type="number"
            name="manual_effort_hours"
            value={formData.manual_effort_hours}
            onChange={(e) => {
              const val = e.target.value;
              // Allow empty string so user can type
              if (val === "" || Number(val) > 0) {
                handleInputChange(e);
              }
            }}
            onBlur={(e) => {
              let val = e.target.value;

              // If empty, keep it empty
              if (val === "") {
                handleInputChange({
                  target: { name: "manual_effort_hours", value: "" },
                });
                return;
              }

              // Otherwise apply min/max bounds
              let numVal = Number(val);
              if (numVal < 1) numVal = 1;
              if (numVal > 744) numVal = 744;

              handleInputChange({
                target: { name: "manual_effort_hours", value: numVal },
              });
            }}
            onKeyDown={(e) => {
              if (e.key === "-" || e.key === "e" || e.key === ".") {
                e.preventDefault();
              }
            }}
            min="1"
            step="1"
            max="744"
            className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Manual Expenses */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">5. Approximate Manual cost currently <span className="text-red-500">*</span></label>
          <input
            type="number"
            name="manual_expenses"
            value={formData.manual_expenses}
            onChange={(e) => {
              const val = e.target.value;
              // Allow empty string so user can type
              if (val === "" || Number(val) > 0) {
                handleInputChange(e);
              }
            }}
            onBlur={(e) => {
              let val = e.target.value;

              // If empty, keep it empty
              if (val === "") {
                handleInputChange({
                  target: { name: "manual_expenses", value: "" },
                });
                return;
              }

              // Otherwise enforce minimum
              let numVal = Number(val);
              if (numVal < 1) numVal = 1;

              handleInputChange({
                target: { name: "manual_expenses", value: numVal },
              });
            }}
            step="1"
            min="1"
            onKeyDown={(e) => {
              if (e.key === "." || e.key === "e" || e.key === "-") {
                e.preventDefault();
              }
            }}
            className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Process Chart File */}
        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">
            6. Upload process Document <span className="text-red-500">*</span>
          </label>

          <div className="relative w-full">
            <input
              type="file"
              name="process_chart_file"
              onChange={handleInputChange}
              accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.xls,.xlsx,.txt" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex items-center justify-between border border-gray-300 rounded-md p-2 text-sm bg-white focus-within:ring-2 focus-within:ring-indigo-500">
              <span className="text-gray-400 truncate">
                {formData?.process_chart_file?.name || formData?.process_chart_file || "Attach Your File Here"}
              </span>
              <Paperclip size={18} className='text-neutral-500' />
            </div>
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

export default RequestAutomation
