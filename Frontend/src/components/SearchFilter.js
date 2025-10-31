import React from 'react'
import { DatePicker, Space } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import { CalendarCog, X } from 'lucide-react';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

dayjs.extend(customParseFormat);

const dateFormat = "DD/MM/YYYY";
const { RangePicker } = DatePicker;

const SearchFilter = ({ searchTerm, setSearchTerm, showFilterBox, setShowFilterBox, tempRange, setTempRange, setStartDate, setEndDate, clearData }) => {
    return (
        <div className="flex justify-end items-center gap-3 relative mb-1">
            {/* 🔍 Search Bar */}
            <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm w-52 focus:ring-2 focus:ring-indigo-500"
            />

            {/* Filter Button */}
            <button
                onClick={() => setShowFilterBox((prev) => !prev)}
                className="px-3 py-2 bg-neutral-500 text-white text-sm rounded-md shadow hover:bg-neutral-600 transition flex items-center gap-2"
            >
               <CalendarCog size={16} /> Filter Date
            </button>

            {/* Date Filter Box (Popup) */}
            {showFilterBox && (
                <div className="absolute right-0 top-12 bg-white border rounded-md shadow-lg p-4 pb-6 z-20 w-64">
                    <button className='absolute top-1 right-1 p-1 rounded-md hover:bg-gray-200 transition' onClick={() => setShowFilterBox(false)}><X size={16} /></button>
                    <Space direction="vertical" size={11}>
                        <RangePicker
                            format={dateFormat}
                            value={tempRange}
                            onChange={(dates) => setTempRange(dates)}
                        />

                        <div className="flex w-full mt-2">
                            <button
                                onClick={() => {
                                    if (tempRange[0] && tempRange[1]) {
                                        setStartDate(tempRange[0].format(dateFormat));
                                        setEndDate(tempRange[1].format(dateFormat));
                                    }
                                    setShowFilterBox(false);
                                }}
                                className="w-full px-4 py-2 bg-neutral-500 text-white text-sm rounded-md shadow hover:bg-neutral-600 transition"
                            >
                                Apply
                            </button>

                        </div>
                            <button
                                onClick={() => clearData()}
                                className="absolute bottom-1 right-4 underline bg-transparent text-red-500 text-sm rounded-md transition"
                            >
                                Reset
                            </button>
                    </Space>
                </div>

            )}
        </div>
    )
}

export default SearchFilter
