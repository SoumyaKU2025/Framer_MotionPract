import { X } from 'lucide-react';
import React, { useState } from 'react'
import { useGlobalContext } from '../Context/UserContext';
import toast from "react-hot-toast";
import { customFetch } from '../utils/customFetch';

const ReasonModal = ({setOpenReasonModal, setOpenViewModal, reasonType, viewDetails, handleAccept, handleReject, handleOnhold}) => {
    const { reason, setReason } = useGlobalContext();
    const [loading, setLoading] = useState(false);
  const handleReasonInput = (e) => {
    setReason(e.target.value);
  };

    const handleConfirm = async () => {
        if (!reason || reason.trim() === "") {
            toast.error("Please enter a reason before confirming.")
            return;
        }

        setLoading(true);
        try {
            if (reasonType === "Accept") {
                await handleAccept(reason.trim());
            } else if (reasonType === "Reject") {
                await handleReject(reason.trim())
            } else if (reasonType === "On Hold") {
                await handleOnhold(reason.trim())
            }

            toast.success(`${reasonType} successfully`);
            setOpenReasonModal(false);
            setOpenViewModal(false);
            setReason("");
            // Optionally refresh the list
            window.location.reload();
        } catch (err) {
            console.error(err);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }
    return (
        <>
            <div className="fixed inset-0 bg-black opacity-40 z-40"></div>
            <div className="view_modal scale-90 w-[514px] h-72 max-h-screen overflow-y-auto bg-white p-4 rounded-3xl fixed z-50 top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 shadow-lg">
                <div className="flex items-center justify-between pb-2 border-b-2 border-neutral-300">
                    <h5 className="text-lg font-semibold">{reasonType} Reason</h5>
                    <button
                        onClick={() => {
                            setOpenReasonModal(false);
                            // setViewDetails({});
                        }}
                        className="p-1 rounded-md hover:bg-gray-200 transition"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-1">
                        <label className="font-medium text-gray-700">
                            Enter the Reason
                        </label>
                        <div className="w-full relative">
                            <textarea
                                name="reason"
                                value={reason || ""}
                                onChange={handleReasonInput}
                                rows={3}
                                maxLength={500}
                                placeholder="e.g., Provide a reason"
                                className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                            />
                            <div className="absolute right-4 bottom-2 text-xs text-gray-500">
                                {reason ? reason.length : 0}/500
                            </div>
                        </div>
                    </div>

                    {/* Button aligned to the right */}
                    <div className="flex justify-end">
                        <button
                            onClick={handleConfirm}
                            disabled={loading}
                            className={`px-4 py-2 text-sm text-white bg-neutral-500 font-semibold rounded-lg hover:bg-neutral-700 hover:text-white transition`}
                        >
                            {loading ? "Processing..." : "Confirm"}
                        </button>
                    </div>
                </div>

            </div>
        </>
    )
}

export default ReasonModal