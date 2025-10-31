import { Clock, Crosshair, FileText, Lightbulb, Wallet, X } from "lucide-react";
import React, { useState } from 'react'
import { customFetch } from "../../utils/customFetch";
import { Link } from "react-router-dom";
import { useGlobalContext } from "../../Context/UserContext";
import ReasonModal from "../ReasonModal";
import ReadMoreText from "../ReadMoreText";
import toast from "react-hot-toast";
import { addMessage } from "../../utils/addMessage";
import CommentActions from "../CommentActions";

const AutomationRequestModal = ({ openViewModal, setOpenViewModal, viewDetails, setViewDetails, role, openReasonModal, setOpenReasonModal }) => {
    const { tabSelected, setTabSelected, user } = useGlobalContext();
    const [reasonType, setReasonType] = useState("");
    const A2I_response_id = user.emp_id;
    const A2I_response_name = user.emp_name;

    const handleReasonModal = (type) => {
        setOpenReasonModal(true);
        setReasonType(type);
    }
    
    const handleAccept = async (reason) => {
        let { request_id } = viewDetails;

        try {

            await customFetch.put("/addAutomationRemark", {
                request_id,
                reason,
            });

            addMessage(viewDetails.request_id, viewDetails.type, user, reason)

            const response = await customFetch.put(
                `/acceptAutomationReq/${request_id}`, {
                    A2I_response_id,
                    A2I_response_name
                }
            );

            window.location.reload();
            // Assuming the response.data contains a success message
            // setSnackbarMessage("Accepted Successfully");
            // setSnackbarOpen(true);
        } catch (err) {
            console.error(err);
        }
    };

    const handleReject = async (reason) => {
        let { request_id } = viewDetails;

        try {
            await customFetch.put("/addAutomationRemark", {
                request_id,
                reason,
            });

            addMessage(viewDetails.request_id, viewDetails.type, user, reason)

            const response = await customFetch.put(
                `/rejectAutomationReq/${request_id}`, {
                    A2I_response_id,
                    A2I_response_name
                }
            );
            console.log(response.data);
            window.location.reload();
            
            // setSnackbarMessage("Declined Successfully");
            // setSnackbarOpen(true);
        } catch (err) {
            console.error(err);
        }
    };

    const handleOnhold = async (reason) => {
        let { request_id } = viewDetails;

        try {
            await customFetch.put("/addAutomationRemark", {
                request_id,
                reason,
            });

            addMessage(viewDetails.request_id, viewDetails.type, user, reason)

            const response = await customFetch.put(
                `/onholdAutomationReq/${request_id}`, {
                    A2I_response_id,
                    A2I_response_name
                }
            );
            console.log(response.data);
            window.location.reload();
            
            // setSnackbarMessage("On Hold Successfully");
            // setSnackbarOpen(true);
        } catch (err) {
            console.error(err);
        }
    };

    const handleInProgress = async () => {
        let { request_id } = viewDetails;

        try {
            const response = await customFetch.put(
                `/inProgressAutomationReq/${request_id}`, {
                    A2I_response_id,
                    A2I_response_name
                }
            );

            toast.success(`In Progress successfully`);
            window.location.reload();
            // Assuming the response.data contains a success message
            // setSnackbarMessage("Accepted Successfully");
            // setSnackbarOpen(true);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCompleted = async () => {
        let { request_id } = viewDetails;

        try {
            const response = await customFetch.put(
                `/completedAutomationReq/${request_id}`, {
                    A2I_response_id,
                    A2I_response_name
                }
            );

            toast.success(`Completed successfully`);
            window.location.reload();
            // Assuming the response.data contains a success message
            // setSnackbarMessage("Accepted Successfully");
            // setSnackbarOpen(true);
        } catch (err) {
            console.error(err);
        }
    };
    return (
        <div>
            {openViewModal && (
                <>
                    {/* Overlay */}
                    <div className="fixed inset-0 bg-black opacity-40 z-20"></div>

                    {openReasonModal && (
                        <ReasonModal setOpenReasonModal={setOpenReasonModal} setOpenViewModal={setOpenViewModal} reasonType={reasonType} viewDetails={viewDetails} handleAccept={handleAccept} handleReject={handleReject} handleOnhold={handleOnhold}/>
                    )}

                    {/* Modal */}
                    <div className="view_modal scale-90 w-[624px] h-fit max-h-screen overflow-y-auto bg-white p-4 rounded-3xl fixed z-30 top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 shadow-lg break-words">

                        {/* Header */}
                        <div className="flex items-center justify-between pb-2 border-b-2 border-neutral-300">
                            <h5 className="text-lg font-semibold">Automation Request Details</h5>
                            <button
                                onClick={() => {
                                    setOpenViewModal(false);
                                    setViewDetails({});
                                }}
                                className="p-1 rounded-md hover:bg-gray-200 transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-3">

                            {/* Avatar + Employee Info */}
                            <div className="flex gap-3 items-center mb-4">
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${[
                                        "bg-red-200 text-red-500",
                                        "bg-green-200 text-green-500",
                                        "bg-yellow-200 text-yellow-500",
                                        "bg-blue-200 text-blue-500",
                                        "bg-purple-200 text-purple-500",
                                        "bg-pink-200 text-pink-500",
                                        "bg-indigo-200 text-indigo-500",
                                        "bg-teal-200 text-teal-500",
                                    ][(viewDetails?.emp_name?.length || 0) % 8]
                                        }`}
                                >
                                    {((name) =>
                                        ((name?.[0] || "") + (name?.split(" ").pop()?.[0] || "")).toUpperCase())(
                                            viewDetails?.emp_name
                                        )}
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-medium text-neutral-500">
                                        Employee Name:{" "}
                                        <span className="font-semibold text-neutral-800">
                                            {viewDetails?.emp_name}
                                        </span>
                                    </span>
                                    <span className="font-medium text-neutral-500">
                                        Employee ID:{" "}
                                        <span className="font-semibold text-neutral-800">
                                            {viewDetails?.emp_id}
                                        </span>
                                    </span>
                                </div>
                            </div>

                            {/* Idea Name & Description */}
                            <div className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-neutral-700">
                                    Process Name:{" "}
                                    <span className="font-normal text-neutral-500">
                                        {viewDetails?.process_name}
                                    </span>
                                </span>
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm font-semibold text-neutral-700">
                                        Process Description
                                    </span>
                                    <span className="text-sm font-normal text-neutral-600">
                                        <ReadMoreText text={viewDetails?.process_description} maxLength={100} />
                                    </span>
                                </div>
                            </div>

                            {/* Extra Details */}
                            <div className={`grid grid-cols-2 ${(role === "Admin" && tabSelected !== "My Requests" && viewDetails.status !== "Completed" && viewDetails.status !== "Rejected") && "pb-3 border-b-2 border-b-neutral-300"} gap-4 mt-4 text-sm`}>
                                <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <Lightbulb size={16} /> Automation Request For?
                                    </span>
                                    <span className="text-neutral-600">{viewDetails?.request_for}</span>
                                </div>

                                <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <Clock size={16} /> Manual Effort per month
                                    </span>
                                    <span className="text-neutral-600">{viewDetails?.manual_effort_hours} hours</span>
                                </div>

                                <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <FileText size={16} /> Process Document
                                    </span>
                                    <span className="text-blue-600 max-w-96 overflow-hidden underline cursor-pointer">
                                        {/* <Link target="_blank" to={`${process.env.REACT_APP_UPLOAD_IMAGES_URL}/${viewDetails?.process_chart_file}`}>{viewDetails?.process_chart_file}</Link> */}
                                        <a target="_blank" href={`${process.env.REACT_APP_UPLOAD_IMAGES_URL}/${viewDetails?.process_chart_file}`} rel="noopener noreferrer">{viewDetails?.process_chart_file}</a>
                                    </span>
                                </div>

                                {viewDetails.previous_file && (<div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <FileText size={16} /> Previous Process Document
                                    </span>
                                    <span className="text-blue-600 underline max-w-96 overflow-hidden cursor-pointer">
                                        {viewDetails?.previous_file && <a target="_blank" href={`${process.env.REACT_APP_UPLOAD_IMAGES_URL}/${viewDetails?.previous_file}`} rel="noopener noreferrer">{viewDetails?.previous_file}</a>}
                                    </span>
                                </div>
                                )}

                                <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <Wallet size={16} /> Approximate Cost
                                    </span>
                                    <span className="text-neutral-600">₹ {viewDetails?.manual_expenses}</span>
                                </div>
                            </div>

                            {/* button */}
                            {(role === "Admin" && viewDetails.emp_id !== user.emp_id && tabSelected !== "My Requests" && (viewDetails.status === "Under Review" || viewDetails.status === "On Hold" )) && (
                                <div className="flex justify-evenly mt-4">
                                    <button
                                        onClick={() => handleReasonModal("Reject")}
                                        className="px-4 py-1 text-sm border-2 text-red-500 border-red-500 font-semibold rounded-lg hover:bg-red-600 hover:text-white transition"
                                    >
                                        Reject
                                    </button>
                                    {viewDetails.status === "On Hold" ? null : (
                                        <button
                                        onClick={() => handleReasonModal("On Hold")}
                                        className="px-4 py-1 text-sm border-2 text-yellow-400 border-yellow-500 font-semibold rounded-lg hover:bg-yellow-400 hover:text-black transition"
                                    >
                                        On Hold
                                    </button>
                                    )}
                                    <button
                                        onClick={() => handleReasonModal("Accept")}
                                        className="px-4 py-1 text-sm border-2 text-green-500 border-green-500 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition"
                                    >
                                        Accept
                                    </button>
                                </div>
                            )}

                             {(role === "Admin" && viewDetails.emp_id !== user.emp_id && tabSelected !== "My Requests" && (viewDetails.status === "Accepted" || viewDetails.status === "In Progress")) && (
                                <div className="flex justify-evenly mt-4">
                                    {/* <button
                                        onClick={handleOnhold}
                                        className="px-4 py-1 text-sm border-2 text-yellow-400 border-yellow-500 font-semibold rounded-lg hover:bg-yellow-400 hover:text-black transition"
                                    >
                                        On Hold
                                    </button> */}
                                    {viewDetails.status === "In Progress" ? null : (
                                        <button
                                            onClick={handleInProgress}
                                            className="px-4 py-1 text-sm border-2 text-blue-500 border-blue-500 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition"
                                        >
                                            In Progress
                                        </button>
                                    )}
                                    {viewDetails.status === "In Progress" ? (
                                        <button
                                            onClick={handleCompleted}
                                            className="px-4 py-1 text-sm border-2 text-green-500 border-green-500 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition"
                                        >
                                            Completed
                                        </button>
                                    ) : null}
                                </div>
                            )}


                        </div>
                        {((role === "Admin" || role === "A2I group") && tabSelected !== "My Requests" && viewDetails.status !== "Completed") && (
                            <CommentActions request_id={viewDetails.request_id} request_type={viewDetails.type} />
                        )}
                    </div>
                </>
            )}
        </div>
    )
}

export default AutomationRequestModal;
