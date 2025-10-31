import React, { useState } from "react";
import ReactDOM from "react-dom";
import { X, Send, ThumbsUp, ThumbsDown, MessageCircleMore, ChevronDown, ChevronUp } from "lucide-react";
import dayjs from "dayjs";
import ReadMoreText from "./ReadMoreText";
import { customFetch } from "../utils/customFetch";
import { useGlobalContext } from "../Context/UserContext";

const CommentBoxModal = ({
    comments,
    comment,
    setComment,
    loading,
    handleAddComment,
    setOpenCommentBox,
    fetchComments
}) => {
    const [openReplies, setOpenReplies] = useState({});
    const [openReplyBox, setOpenReplyBox] = useState({});
    const [replyText, setReplyText] = useState({});
    const [showLikedUsers, setShowLikedUsers] = useState({});
    const [showDisLikedUsers, setShowDisLikedUsers] = useState({});
    const { user } = useGlobalContext();

    const toggleReplies = (commentId) => {
        setOpenReplies(prev => ({
            ...prev,
            [commentId]: !prev[commentId]
        }));
    };

    const toggleReplBox = (commentId) => {
        setOpenReplyBox(prev => ({
            ...prev,
            [commentId]: !prev[commentId]
        }));
    };

    const toggleShowLikeUsers = (commentId) => {
        setShowLikedUsers(prev => ({
            ...prev,
            [commentId]: !prev[commentId]
        }));
    };

    const toggleShowDisLikeUsers = (commentId) => {
        setShowDisLikedUsers(prev => ({
            ...prev,
            [commentId]: !prev[commentId]
        }));
    };

    const handleCommentReaction = async (comment_id, type) => {
        try {
            const payload = { comment_id, emp_id: user.emp_id, emp_name: user.emp_name, type };
            const { data } = await customFetch.post("/addCommentReaction", payload);

            if (data.success) {
                fetchComments(); // Refetch comments to update likes/dislikes
            }
        } catch (err) {
            console.error("Error reacting to comment:", err);
        }
    };

    const handleAddReply = async (comment_id) => {
        const reply = replyText[comment_id]?.trim();
        if (!reply) return;

        try {
            const payload = { comment_id, emp_id: user.emp_id, emp_name: user.emp_name, reply };
            const { data } = await customFetch.post("/addCommentReply", payload);

            if (data.success) {
                setReplyText(prev => ({ ...prev, [comment_id]: "" }));
                fetchComments(); // Refetch to show new reply
            }
        } catch (err) {
            console.error("Error adding reply:", err);
        }
    };

    // console.log(comments.map((item) => item.likedUsers.map((items) => items.emp_id)))

    return ReactDOM.createPortal(
        <>
            {/* Dark overlay */}
            <div
                className="fixed inset-0 bg-black/40 z-[99]"
                onClick={() => setOpenCommentBox(false)}
            ></div>

            {/* Floating comment box */}
            <div className="fixed z-[100] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white w-[700px] h-[80vh] overflow-y-auto rounded-3xl shadow-xl border border-neutral-300 p-4">
                <button
                    className="absolute top-3 right-3 text-neutral-500 hover:text-red-500"
                    onClick={() => setOpenCommentBox(false)}
                >
                    <X size={18} />
                </button>

                <h3 className="text-lg font-semibold text-neutral-700 mb-3">
                    Comments ({comments.length})
                </h3>

                <div className="relative">
                    <textarea
                        className="w-full relative p-2 border bg-gray-50 border-neutral-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                        rows={3}
                        placeholder="Write your comments here..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />

                    <button
                        onClick={handleAddComment}
                        disabled={loading}
                        className="absolute bottom-4 right-2 flex items-center gap-1 bg-[#8676EA] text-white p-2 rounded-md transition disabled:opacity-50"
                    >
                        {loading ? "Posting" : <Send size={18} />}
                    </button>
                </div>

                <div className="h-[23rem] overflow-y-auto mt-3 space-y-3">
                    {comments.length > 0 ? (
                        comments.map((c, index) => (
                            <div
                                key={index}
                                className="p-2"
                            >
                                <div className="flex items-center gap-2">
                                    <div
                                        className={`p-[6px] rounded-full flex items-center justify-center text-sm font-bold ${[
                                            "bg-red-200 text-red-500",
                                            "bg-green-200 text-green-500",
                                            "bg-yellow-200 text-yellow-500",
                                            "bg-blue-200 text-blue-500",
                                            "bg-purple-200 text-purple-500",
                                            "bg-pink-200 text-pink-500",
                                            "bg-indigo-200 text-indigo-500",
                                            "bg-teal-200 text-teal-500",
                                        ][(c.emp_name?.length || 0) % 8]
                                            }`}
                                    >
                                        {((name) =>
                                            ((name?.[0] || "") + (name?.split(" ").pop()?.[0] || "")).toUpperCase())(
                                                c.emp_name
                                            )}
                                    </div>
                                    <div className="font-medium text-sm text-gray-800">{c.emp_name}</div>
                                    <div className="text-xs text-gray-400">{dayjs(c.created_at).format("MMM DD, YYYY")}</div>
                                </div>

                                <p className="text-gray-700 text-sm mt-2"><ReadMoreText text={c.comment} maxLength={90} /></p>

                                <div className="flex gap-3 items-center">
                                    <div
                                        className="relative"
                                        onMouseEnter={() => toggleShowLikeUsers(c.id)}
                                        onMouseLeave={() => toggleShowLikeUsers(c.id)}
                                    >
                                        <button
                                            className="flex items-center gap-1"
                                            onClick={() => handleCommentReaction(c.id, "like")}
                                        >
                                            <ThumbsUp
                                                size={15}
                                                className={c.userReaction === "like" ? "text-red-500 fill-current" : "text-gray-500"}
                                            />
                                            <span className="text-xs">{c.likes}</span>
                                        </button>

                                        <div
                                            className={`absolute left-0 top-3 w-44 max-h-44 overflow-y-auto bg-white shadow-md rounded-md p-2 z-10 border border-gray-200 transform transition-all duration-200 ease-out
                                                    ${showLikedUsers[c.id] && c.likedUsers?.length > 0 ? "opacity-100 translate-y-1 visible" : "opacity-0 -translate-y-1 invisible"}
                                                 `}
                                        >
                                            <div className="text-xs text-gray-400 py-1">Liked by</div>
                                            {c.likedUsers?.map((l_Users, i) => (
                                                <div key={i} className="text-xs text-gray-700 border-b last:border-none py-1">
                                                    {l_Users.emp_name}
                                                </div>
                                            ))}
                                        </div>
                                    </div>


                                    <div
                                        className="relative"
                                        onMouseEnter={() => toggleShowDisLikeUsers(c.id)}
                                        onMouseLeave={() => toggleShowDisLikeUsers(c.id)}
                                    >
                                        <button
                                            className="flex items-center gap-1"
                                            onClick={() => handleCommentReaction(c.id, "dislike")}
                                        >
                                            <ThumbsDown
                                                size={15}
                                                className={c.userReaction === "dislike" ? "text-gray-600 fill-current" : "text-gray-500"}
                                            />
                                            <span className="text-xs">{c.dislikes}</span>
                                        </button>

                                        {showDisLikedUsers[c.id] && c.dislikedUsers?.length > 0 && (
                                            <div
                                                className={`absolute left-0 top-3 w-44 max-h-44 overflow-y-auto bg-white shadow-md rounded-md p-2 z-10 border border-gray-200 transition-all duration-200 ease-out ${showDisLikedUsers[c.id]
                                                        ? "opacity-100 translate-y-1"
                                                        : "opacity-0 -translate-y-1 pointer-events-none"
                                                    }`}
                                            >
                                                <div className="text-xs text-gray-400 py-1">Disliked by</div>
                                                {c.dislikedUsers?.map((u, i) => (
                                                    <div key={i} className="text-xs text-gray-700 border-b last:border-none py-1">
                                                        {u.emp_name}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <button className='flex items-center gap-1' onClick={() => toggleReplBox(c.id)}><MessageCircleMore size={15} /><span className="text-xs">Reply</span></button>
                                </div>

                                {openReplyBox[c.id] && (
                                    <div className="flex gap-2 items-center mt-3">
                                        <textarea
                                            className="w-full relative p-2 border bg-gray-50 border-neutral-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                                            rows={2}
                                            placeholder="Write a reply..."
                                            value={replyText[c.id] || ""}
                                            onChange={(e) => setReplyText(prev => ({ ...prev, [c.id]: e.target.value }))}
                                        />
                                        <button onClick={() => toggleReplBox(c.id)} className="bg-[#8676EA] text-white p-2 rounded">Cancel</button>
                                        <button onClick={() => handleAddReply(c.id)} className="bg-[#8676EA] text-white p-2 rounded">Reply</button>
                                    </div>
                                )}

                                {c?.replies?.length > 0 && (
                                    <button
                                        className="flex gap-2 text-sm mt-3 items-center text-blue-600"
                                        onClick={() => toggleReplies(c.id)}
                                    >
                                        {openReplies[c.id] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                        {openReplies[c.id] ? `Hide Replies` : `See ${c.replies.length} Replies`}
                                    </button>
                                )}

                                {openReplies[c.id] && c.replies.map((r) => (
                                    <div key={r.id} className="ml-10 mt-2 p-2 rounded-lg">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className={`p-[6px] rounded-full flex items-center justify-center text-sm font-bold ${[
                                                    "bg-red-200 text-red-500",
                                                    "bg-green-200 text-green-500",
                                                    "bg-yellow-200 text-yellow-500",
                                                    "bg-blue-200 text-blue-500",
                                                    "bg-purple-200 text-purple-500",
                                                    "bg-pink-200 text-pink-500",
                                                    "bg-indigo-200 text-indigo-500",
                                                    "bg-teal-200 text-teal-500",
                                                ][(r.emp_name?.length || 0) % 8]
                                                    }`}
                                            >
                                                {((name) =>
                                                    ((name?.[0] || "") + (name?.split(" ").pop()?.[0] || "")).toUpperCase())(
                                                        r.emp_name
                                                    )}
                                            </div>
                                            <div className="font-medium text-sm">{r.emp_name}</div>
                                            <div className="text-xs text-gray-400">{dayjs(r.created_at).format("MMM DD, YYYY")}</div>
                                        </div>
                                        <div className="text-gray-700 text-sm mt-2">{r.reply}</div>
                                    </div>
                                ))}
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 text-sm italic">No comments yet</p>
                    )}
                </div>
            </div>
        </>,
        document.body
    );
};

export default CommentBoxModal;
