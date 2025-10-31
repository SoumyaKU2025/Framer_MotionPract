import React from "react";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import { Download } from "lucide-react";
import toast from "react-hot-toast";

const DownloadExcel = ({ filteredData, activeTab, type }) => {
  const getHeaders = () => {
    switch (type) {
      case "automation":
        return [
          { header: "Employee ID", key: "emp_id", width: 15 },
          { header: "Employee Name", key: "emp_name", width: 20 },
          { header: "Process Name", key: "process_name", width: 30 },
          { header: "Process Description", key: "process_description", width: 30 },
          { header: "Process Chart File", key: "process_chart_file", width: 25 },
          { header: "Request For", key: "request_for", width: 15 },
          { header: "Manual Effort Hours", key: "manual_effort_hours", width: 20 },
          { header: "Manual Expenses", key: "manual_expenses", width: 20 },
          { header: "Status", key: "status", width: 15 },
          { header: "Created At", key: "created_at", width: 15 },
          { header: "A2I Name", key: "A2I_response_name", width: 18 },
          { header: "A2I Updated Date", key: "A2I_update_date", width: 18 },
        ];
      case "enthusiast":
        return [
          { header: "Employee ID", key: "emp_id", width: 15 },
          { header: "Employee Name", key: "emp_name", width: 20 },
          { header: "Skills Profile", key: "skills_profile", width: 20 },
          { header: "AI Tools Known", key: "ai_tools_known", width: 20 },
          { header: "Automation Experience", key: "automation_experience", width: 20 },
          { header: "Automation Description", key: "automation_description", width: 30 },
          { header: "Time Available Daily", key: "time_available_daily", width: 20 },
          { header: "Expertise Level", key: "expertise_level", width: 15 },
          { header: "Status", key: "status", width: 15 },
          { header: "Created At", key: "created_at", width: 15 },
          { header: "A2I Name", key: "A2I_response_name", width: 18 },
          { header: "A2I Updated Date", key: "A2I_update_date", width: 18 },
        ];
      case "innovation":
        return [
      // { header: "Innovation ID", key: "Innovation_id", width: 15 },
      { header: "Employee ID", key: "emp_id", width: 15 },
      { header: "Employee Name", key: "emp_name", width: 25 },
      { header: "Idea Name", key: "idea_name", width: 45 },
      { header: "Idea Description", key: "idea_description", width: 45 },
      // { header: "Idea Caters", key: "idea_caters", width: 25 },
      { header: "Target Audience", key: "target_audience", width: 25 },
      // { header: "Market Size", key: "market_size", width: 20 },
      { header: "Idea Tried Before?", key: "tried_before", width: 20 },
      { header: "Artifacts", key: "upload_path", width: 25 },
      { header: "Join Implementation Team?", key: "join_implementation_team", width: 18 },
      { header: "Created At", key: "created_at", width: 20 },
      { header: "Status", key: "status", width: 15 },
      { header: "A2I Name", key: "A2I_response_name", width: 18 },
      { header: "A2I Updated Date", key: "A2I_update_date", width: 18 },
      // { header: "Group Name", key: "groupName", width: 25 },
    ];
      default:
        return [];
    }
  };

  const formatRowData = (item) => {
    const base = {
      emp_id: item.emp_id,
      emp_name: item.emp_name,
      created_at: item.created_at
        ? dayjs(item.created_at).format("YYYY-MM-DD")
        : "-",
      status: item.status === "Declined" && type === "innovation" ? "Rejected" : item.status,
      A2I_response_name: item.A2I_response_name || "-",
      A2I_update_date: item.A2I_update_date
        ? new Date(item.A2I_update_date).toLocaleDateString("en-GB")
        : "-",
    };

    switch (type) {
      case "automation":
        return {
          ...base,
          process_name: item.process_name,
          process_description: item.process_description,
          process_chart_file: item.process_chart_file,
          request_for: item.request_for,
          manual_effort_hours: item.manual_effort_hours,
          manual_expenses: item.manual_expenses,
        };
      case "enthusiast":
        return {
          ...base,
          skills_profile: item.skills_profile,
          ai_tools_known: item.ai_tools_known,
          automation_experience: item.automation_experience,
          automation_description: item.automation_description || "-",
          time_available_daily: item.time_available_daily,
          expertise_level: item.expertise_level,
        };
      case "innovation":
        return {
          ...base,
          idea_name: item.idea_name,
          idea_description: item.idea_description,
          target_audience: item.target_audience,
          tried_before: item.tried_before,
          upload_path: item.upload_path,
          join_implementation_team: item.join_implementation_team,
        };
      default:
        return base;
    }
  };

  const handleDownload = async () => {
    if (!filteredData || filteredData.length === 0) {
      toast.error(`No ${activeTab === "Declined" ? "Rejected" : activeTab} records available to download.`);
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(`${activeTab === "Declined" ? "Rejected" : activeTab} Data`);

    const headers = getHeaders();
    worksheet.columns = headers;

    filteredData.forEach((item) => worksheet.addRow(formatRowData(item)));

    // 🧩 Header styling
    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 12 };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "4B5563" } };
      cell.border = {
        top: { style: "thin", color: { argb: "FF999999" } },
        left: { style: "thin", color: { argb: "FF999999" } },
        bottom: { style: "thin", color: { argb: "FF999999" } },
        right: { style: "thin", color: { argb: "FF999999" } },
      };
    });

    // 🟨 Alternate row styling
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber !== 1) {
        row.eachCell((cell) => {
          cell.alignment = { vertical: "middle", wrapText: true };
          cell.border = {
            top: { style: "thin", color: { argb: "FFE5E7EB" } },
            left: { style: "thin", color: { argb: "FFE5E7EB" } },
            bottom: { style: "thin", color: { argb: "FFE5E7EB" } },
            right: { style: "thin", color: { argb: "FFE5E7EB" } },
          };
          if (rowNumber % 2 === 0) {
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: { argb: "FFF3F4F6" },
            };
          }
        });
      }
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filePrefix =
      type === "automation"
        ? "Automation"
        : type === "innovation"
        ? "Innovation"
        : "Enthusiasts";

    saveAs(blob, `${filePrefix}_${activeTab === "Declined" ? "Rejected" : activeTab}.xlsx`);
  };

  return (
    <button
      onClick={handleDownload}
      className={`text-white text-sm px-3 py-2 rounded-lg shadow-md flex items-center gap-2 transition-all duration-300 
    
           bg-neutral-500 hover:bg-neutral-400
      `}
    >
      <Download size={16} />
      <span>Export Data</span>
    </button>
  );
};

export default DownloadExcel;
