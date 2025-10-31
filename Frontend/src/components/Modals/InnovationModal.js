import { Crosshair, FileText, Lightbulb, Merge, RefreshCcw, X } from "lucide-react";
import React, { useState } from 'react'
import { customFetch } from "../../utils/customFetch";
import { Link } from "react-router-dom";
import { useGlobalContext } from "../../Context/UserContext";
import ReasonModal from "../ReasonModal";
import ReadMoreText from "../ReadMoreText";
import toast from "react-hot-toast";
import { addMessage } from "../../utils/addMessage";
import CommentActions from "../CommentActions";

const InnovationModal = ({ openViewModal, setOpenViewModal, viewDetails, setViewDetails, role, openReasonModal, setOpenReasonModal }) => {
    const { tabSelected, setTabSelected, user } = useGlobalContext();
    const [reasonType, setReasonType] = useState("");
    const A2I_response_id = user.emp_id;
    const A2I_response_name = user.emp_name;

    const handleReasonModal = (type) => {
        setOpenReasonModal(true);
        setReasonType(type);
    }

    const handleAccept = async (reason) => {
        let { Innovation_id } = viewDetails;

        try {
            await customFetch.put("/addInnovationRemark", {
                Innovation_id,
                reason,
            });

            addMessage(viewDetails.Innovation_id, viewDetails.type, user, reason)

            const response = await customFetch.put(
                `/accpetInnovation/${Innovation_id}`, {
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

    const handleDecline = async (reason) => {
        let { Innovation_id } = viewDetails;

        try {
            await customFetch.put("/addInnovationRemark", {
                Innovation_id,
                reason,
            });

            addMessage(viewDetails.Innovation_id, viewDetails.type, user, reason)

            const response = await customFetch.put(
                `/declinInnovation/${Innovation_id}`, {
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
        let { Innovation_id } = viewDetails;

        try {
            await customFetch.put("/addInnovationRemark", {
                Innovation_id,
                reason,
            });

            addMessage(viewDetails.Innovation_id, viewDetails.type, user, reason);

            const response = await customFetch.put(
                `/onholdInnovation/${Innovation_id}`, {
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
        let { Innovation_id } = viewDetails;

        try {
            const response = await customFetch.put(
                `/inProgressInnovation/${Innovation_id}`, {
                    A2I_response_id,
                    A2I_response_name
                }
            );
            toast.success(`In Progress successfully`);
            console.log(response.data);
            window.location.reload();
            // setSnackbarMessage("On Hold Successfully");
            // setSnackbarOpen(true);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCompleted = async () => {
        let { Innovation_id } = viewDetails;

        try {
            const response = await customFetch.put(
                `/completedInnovation/${Innovation_id}`, {
                    A2I_response_id,
                    A2I_response_name
                }
            );
            toast.success(`Completed successfully`);
            console.log(response.data);
            window.location.reload();
            // setSnackbarMessage("On Hold Successfully");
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
                        <ReasonModal setOpenReasonModal={setOpenReasonModal} setOpenViewModal={setOpenViewModal} reasonType={reasonType} viewDetails={viewDetails} handleAccept={handleAccept} handleReject={handleDecline} handleOnhold={handleOnhold} />
                    )}

                    {/* Modal */}
                    <div className="view_modal scale-90 w-[624px] h-fit max-h-screen overflow-y-auto bg-white p-4 rounded-3xl fixed z-30 top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 shadow-lg break-words">

                        {/* Header */}
                        <div className="flex items-center justify-between pb-2 border-b-2 border-neutral-300">
                            <h5 className="text-lg font-semibold">Innovation Details</h5>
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
                                    Idea Name:{" "}
                                    <span className="font-normal text-neutral-500">
                                        {viewDetails?.idea_name}
                                    </span>
                                </span>
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm font-semibold text-neutral-700">
                                        Idea Description
                                    </span>
                                    <span className="text-sm font-normal text-neutral-600">
                                      <ReadMoreText text={viewDetails?.idea_description} maxLength={100} />
                                    </span>
                                </div>
                            </div>

                            {/* Extra Details */}
                            <div className={`grid grid-cols-2 ${(role === "Admin" && tabSelected !== "My Innovation" && viewDetails.status !== "Completed" && viewDetails.status !== "Declined" ) && "pb-2 border-b-2 border-b-neutral-300"} gap-4 mt-4 text-sm`}>
                                {/* <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <Lightbulb size={16} /> Idea Caters
                                    </span>
                                    <span className="text-neutral-600">{viewDetails?.market}</span>
                                </div> */}

                                <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <Crosshair size={16} /> Target Audience
                                    </span>
                                    <span className="text-neutral-600"><ReadMoreText text={viewDetails?.target_audience} maxLength={20} /></span>
                                </div>

                                <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <FileText size={16} /> Artifacts
                                    </span>
                                    <span className="text-blue-600 underline max-w-96 overflow-hidden cursor-pointer">
                                        {viewDetails?.upload_path && <a target="_blank" href={`${process.env.REACT_APP_UPLOAD_IMAGES_URL}/${viewDetails?.upload_path}`} rel="noopener noreferrer">{viewDetails?.upload_path}</a>}
                                    </span>
                                </div>

                                {viewDetails.reference_links && (
                                    <div className="flex flex-col">
                                        <span className="flex items-center gap-1 font-semibold">
                                            <RefreshCcw size={16} /> Reference Link
                                        </span>
                                        <span className="text-blue-600 underline cursor-pointer"><Link to={viewDetails?.reference_links} target="_blank">Click Here</Link></span>
                                    </div>
                                )}

                                {viewDetails.previous_upload_path && (<div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <FileText size={16} /> Previous Artifacts
                                    </span>
                                    <span className="text-blue-600 underline max-w-96 overflow-hidden cursor-pointer">
                                        {viewDetails?.previous_upload_path && <a target="_blank" href={`${process.env.REACT_APP_UPLOAD_IMAGES_URL}/${viewDetails?.previous_upload_path}`} rel="noopener noreferrer">{viewDetails?.previous_upload_path}</a>}
                                    </span>
                                </div>
                                )}

                                <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <RefreshCcw size={16} />Idea tried before?
                                    </span>
                                    <span className="text-neutral-600">{viewDetails?.tried_before}</span>
                                </div>

                                <div className="flex flex-col">
                                    <span className="flex items-center gap-1 font-semibold">
                                        <Merge size={16} /> Join Implementation Team?
                                    </span>
                                    <span className="text-neutral-600">{viewDetails?.join_implementation_team}</span>
                                </div>
                            </div>

                            {/* button */}
                            {(role === "Admin" && viewDetails.emp_id !== user.emp_id && tabSelected !== "My Innovation" && (viewDetails.status === "Under Review" || viewDetails.status === "On Hold")) && (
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

                            {(role === "Admin" && viewDetails.emp_id !== user.emp_id && tabSelected !== "My Innovation" && (viewDetails.status === "Accepted" || viewDetails.status === "InProgress")) && (
                                <div className="flex justify-evenly mt-4">
                                    {/* <button
                                        onClick={handleOnhold}
                                        className="px-4 py-1 text-sm border-2 text-yellow-400 border-yellow-500 font-semibold rounded-lg hover:bg-yellow-400 hover:text-black transition"
                                    >
                                        On Hold
                                    </button> */}
                                    {viewDetails.status === "InProgress" ? null : (
                                        <button
                                        onClick={handleInProgress}
                                        className="px-4 py-1 text-sm border-2 text-blue-500 border-blue-500 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition"
                                    >
                                        In Progress
                                    </button>
                                    )}
                                    {viewDetails.status === "InProgress" ? (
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
                        {((role === "Admin" || role === "A2I group") && tabSelected !== "My Innovation" && viewDetails.status !== "Completed") && (
                            <CommentActions request_id={viewDetails.Innovation_id} request_type={viewDetails.type} />
                        )}
                    </div>
                </>
            )}
        </div>
    )
}

export default InnovationModal
