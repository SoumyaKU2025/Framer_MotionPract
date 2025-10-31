import React, { useEffect, useState } from "react";
import AutomationRequestModal from "../Modals/AutomationRequestModal";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import SearchFilter from "../SearchFilter";
import { PencilLine } from "lucide-react";
import ReadMoreText from "../ReadMoreText";
import StatusTab from "../StatusTab";
import { sortData, toggleSort } from "../../utils/sortTable";
import DownloadExcel from "../generateReports/downloadbutton";
import MessageBox from "../MessageBox";
import Pagination from "../Pagination";

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

dayjs.extend(customParseFormat);

const dateFormat = "DD/MM/YYYY";

const AutomationViewTable = ({
    handleEdit,
    automationAllData,
    userAutomationData,
    onViewAutomation, // function to handle "View" button
    openViewModal,
    setOpenViewModal,
    viewDetails,
    setViewDetails,
    role,
    empId,
    openReasonModal,
    setOpenReasonModal
}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [selectedRow, setSelectedRow] = useState(null);
    const [tempRange, setTempRange] = useState([null, null]);
    const [showFilterBox, setShowFilterBox] = useState(false);
    const [activeTab, setActiveTab] = useState("Under Review");
    const [sort, setSort] = useState({ col: null, asc: true });
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    console.log(viewDetails);
    // 🎯 Role-based filter first
    let roleFilteredData = automationAllData;

    if (role !== "Admin" && role !== "A2I group") {
        // For normal users → show only their own data
        roleFilteredData = userAutomationData;
    }

    const filteredData = roleFilteredData.filter((item) => {
        const matchSearch =
            (item.emp_name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
            (item.process_name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
            (item.status?.toLowerCase() || "").includes(searchTerm.toLowerCase());

        const itemDate = dayjs(item.created_at); // parse item date
        const matchStart = startDate ? itemDate.isSameOrAfter(dayjs(startDate, dateFormat), 'day') : true;
        const matchEnd = endDate ? itemDate.isSameOrBefore(dayjs(endDate, dateFormat), 'day') : true;

        return matchSearch && matchStart && matchEnd;
    });
      
    const tableData = activeTab === 'All' ? filteredData : filteredData.filter(item => item.status === activeTab);

    const clearData = () => {
        setSearchTerm(""); // Clear search term
        setStartDate(""); // Clear start date
        setEndDate(""); // Clear end date
        setTempRange([null, null]);
        // setShowFilterBox(false);
    };

    const headers = [
        { key: "emp_name", label: "Employee Name", minWidth: "100px" },
        { key: "process_name", label: "Process Name", minWidth: "180px" },
        { key: "created_at", label: "Date" },
        { key: "status", label: "Status" },
        { key: "action", label: "Action", sortable: false },
        { key: "comments", label: "Comments", sortable: false },
        { key: "A2I_response_name", label: "Reviewer", minWidth: "145px" },
        { key: "A2I_update_date", label: "Reviewer Update Date"},
    ];

    const statusTabs = [
        { key: 'Under Review', label: "Under Review", count: filteredData.filter(item => item.status === 'Under Review').length },
        { key: 'On Hold', label: "On Hold", count: filteredData.filter(item => item.status === 'On Hold').length  },
        { key: 'Rejected', label: "Rejected", count: filteredData.filter(item => item.status === 'Rejected').length  },
        { key: 'Accepted', label: "Accepted", count: filteredData.filter(item => item.status === 'Accepted').length  },
        { key: 'In Progress', label: "In Progress", count: filteredData.filter(item => item.status === 'In Progress').length  },
        { key: 'Completed', label: "Completed", count: filteredData.filter(item => item.status === 'Completed').length  },
        { key: 'All', label: "All", count: filteredData.length }
    ];

    const sorted = sortData(tableData, sort);

    const doSort = (col) => setSort(toggleSort(sort, col));

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = sorted.slice(startIndex, endIndex);
    const totalPages = Math.ceil(sorted.length / itemsPerPage);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, startDate, endDate, activeTab, sort]);

    return (
        <div className="w-full h-[75vh] flex flex-col gap-2">
            <AutomationRequestModal openViewModal={openViewModal} setOpenViewModal={setOpenViewModal} openReasonModal={openReasonModal} setOpenReasonModal={setOpenReasonModal} viewDetails={viewDetails} setViewDetails={setViewDetails} role={role} />

            <div className="flex justify-between items-center">
            <h3 className="text-2xl font-semibold inline-block gap-2 bg-gradient-to-r from-[#8676ea] from-[35%] to-[#1C2A6E] to-[65%] bg-clip-text text-transparent">
                Review Automation
            </h3>
                <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} tempRange={tempRange} setTempRange={setTempRange} setStartDate={setStartDate} setEndDate={setEndDate} showFilterBox={showFilterBox} setShowFilterBox={setShowFilterBox} clearData={clearData} />
            </div>
                {/* <DownloadExcel type={"automation"} filteredData={tableData} activeTab={activeTab} /> */}
                {/* 🔍 Search & Filter Bar */}
                <div className="flex justify-between items-center"><StatusTab statusTabs={statusTabs} activeTab={activeTab} setActiveTab={setActiveTab} setSort={setSort} setSearchTerm={setSearchTerm} /></div>
            {/* 📊 Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200 shadow-md rounded-lg">
                    <thead className="bg-gray-100 text-gray-700 text-sm sticky top-0 z-10">
                        <tr>
                            {headers.map(({ key, label, minWidth, sortable = true }) => (
                                <th
                                    key={key}
                                    onClick={sortable ? () => doSort(key) : undefined}
                                    className={`px-4 py-2 text-left border cursor-pointer select-none whitespace-nowrap ${minWidth ? `min-w-[${minWidth}]` : ""}`}
                                >
                                    <div className="flex items-center gap-1">
                                        {label}
                                        {sortable && (
                                            <span className="text-xs text-gray-500">
                                                {sort.col === key ? (sort.asc ? "▲" : "▼") : "⇅"}
                                            </span>
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-700">
                        {paginatedData.map((item, index) => (
                            <tr
                                key={index}
                                className={`hover:bg-gray-50 cursor-pointer ${selectedRow === index ? "bg-blue-100" : ""
                                    }`}
                                onClick={() => setSelectedRow(index)}
                            >
                                {/* Employee Name */}
                                <td className="px-4 py-2 border">{item.emp_name}</td>
                                {/* Idea Description */}
                                <td className="px-4 py-2 border max-w-[160px] break-words">
                                    {item.process_name}
                                </td>
                                
                                {/* Date */}
                                <td className="px-4 py-2 border">
                                    {new Date(item.created_at).toLocaleDateString("en-GB")}
                                </td>

                                {/* Status */}
                                <td className="px-2 py-2 border whitespace-nowrap">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${item.status === "Accepted"
                                            ? "bg-green-100 text-green-700"
                                            : item.status === "In Progress"
                                                ? "bg-blue-100 text-blue-700"
                                                : item.status === "Rejected"
                                                    ? "bg-red-100 text-red-700"
                                                    : item.status === "Completed"
                                                        ? "bg-emerald-200 text-emerald-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                            }`}
                                    >
                                        {item.status}
                                    </span>
                                </td>

                                {/* Action */}
                                <td className="px-4 py-2 border">
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => onViewAutomation(item)}
                                            className="px-3 py-1 text-sm border-[1.5px] rounded-md text-blue-500 border-blue-300 hover:bg-blue-500 hover:text-white transition"
                                        >
                                            View
                                        </button>
                                    </div>
                                </td>

                                {/* Remarks */}
                                <td className="px-2 py-2 border max-w-[190px] break-words">
                                    {/* <ReadMoreText text={item.remarks} maxLength={75} /> */}
                                    {item.status !== "Completed" && (
                                        <div className="flex justify-center items-center">
                                            <MessageBox request_id={item.request_id} request_type={item.type} />
                                        </div>
                                    )}
                                </td>
                                <td className="px-4 py-2 border">
                                    {item.A2I_response_name ? item.A2I_response_name : "-"}
                                </td>
                                <td className="px-4 py-2 border">
                                    {item.A2I_update_date ? new Date(item.A2I_update_date).toLocaleDateString("en-GB") : "-"}
                                </td>
                            </tr>
                        ))}
                        {paginatedData.length === 0 && (
                            <tr>
                                <td
                                    colSpan={8}
                                    className="text-center py-4 text-gray-500 text-sm"
                                >
                                    No records found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
                {paginatedData.length ? <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    setCurrentPage={setCurrentPage}
                    itemsPerPage={itemsPerPage}
                    setItemsPerPage={setItemsPerPage}
                    totalItems={sorted.length}
                /> : null}
        </div>
    );
};

export default AutomationViewTable;
