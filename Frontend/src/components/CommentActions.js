import { MessageSquareMore, ThumbsDown, Send, X, ThumbsUp } from "lucide-react";
import React, { useEffect, useState } from "react";
import { customFetch } from "../utils/customFetch";
import { useGlobalContext } from "../Context/UserContext";
import dayjs from "dayjs";
import ReactDOM from "react-dom";
import CommentBoxModal from "./CommentBoxModal";

const CommentActions = ({ request_id, request_type }) => {
    const { user } = useGlobalContext();
    const [comment, setComment] = useState("");
    const [openCommentBox, setOpenCommentBox] = useState(false);
    const [loading, setLoading] = useState(false);
    const [comments, setComments] = useState([]);
    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);
    const [userReaction, setUserReaction] = useState(null); // 'like', 'dislike', or null
    const [likedUsers, setLikedUser] = useState([])
    const [dislikedUsers, setDisLikedUser] = useState([])
    const [showLikedUsers, setShowLikedUsers] = useState(false);
    const [showDisLikedUsers, setShowDisLikedUsers] = useState(false);

    // Fetch comments & reactions
    useEffect(() => {
        fetchComments();
        fetchReactions();
    }, []);

    const fetchComments = async () => {
        try {
            const { data } = await customFetch.get("/getCommentsWithReactionsAndReplies", {
                params: { request_id, request_type, emp_id: user.emp_id },
            });
            if (data.comments) setComments(data.comments);
        } catch (err) {
            console.error("Error fetching comments:", err);
        }
    };

    const fetchReactions = async () => {
        try {
            const { data } = await customFetch.get("/getReactionCounts", {
                params: { request_id, request_type, emp_id: user.emp_id },
            });
            if (data.success) {
                setLikes(data.likes);
                setDislikes(data.dislikes);
                setUserReaction(data.userReaction);
                setLikedUser(data.likedUsers);
                setDisLikedUser(data.dislikedUsers);
            }
        } catch (err) {
            console.error("Error fetching reactions:", err);
        }
    };

    const handleAddComment = async () => {
        if (!comment.trim()) return;

        const newComment = {
            emp_name: user.emp_name,
            comment,
            created_at: new Date().toISOString(),
        };

        try {
            setLoading(true);
            setComments((prev) => [newComment, ...prev]);

            const payload = {
                request_id,
                request_type,
                emp_id: user.emp_id,
                emp_name: user.emp_name,
                comment,
            };

            const { data } = await customFetch.post("/addComment", payload);
            if (data.comments) setComments(data.comments);
            setComment("");
        } catch (err) {
            console.error("Error adding comment:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleReaction = async (type) => {
        try {
            const payload = { request_id, request_type, emp_id: user.emp_id, emp_name: user.emp_name, type };
            const { data } = await customFetch.post("/addReaction", payload);

            if (data.success) {
                fetchReactions()
                setLikes(data.likes);
                setDislikes(data.dislikes);

                // Toggle logic: if user clicked same reaction as before, remove it
                if (userReaction === type) {
                    setUserReaction(null);
                } else {
                    setUserReaction(type);
                }
            }
        } catch (err) {
            console.error("Error adding reaction:", err);
        }
    };


    return (
        <div className="mt-3">
            {/* Buttons Row */}
            <div className="flex justify-evenly items-center mb-2">
                {/* Like button */}
                <div
                    className="relative"
                    onMouseEnter={() => setShowLikedUsers(true)}
                    onMouseLeave={() => setShowLikedUsers(false)}
                >
                    <button
                        className="p-2 transition flex gap-2"
                        onClick={() => handleReaction("like")}
                        title="Like"
                    >
                        <ThumbsUp
                            className={userReaction === "like" ? "text-red-500 fill-current" : "text-gray-500"}
                        />
                        {likes}
                    </button>

                    {likedUsers.length > 0 && (
                        <div
                            className={`absolute left-0 bottom-full w-44 max-h-44 overflow-y-auto bg-white shadow-md rounded-md p-2 z-10 border border-gray-200 transition-all duration-200 ease-out ${showLikedUsers
                                ? "opacity-100 translate-y-1"
                                : "opacity-0 -translate-y-1 pointer-events-none"
                                }`}
                        >
                            <div className="text-xs text-gray-400 py-1">Liked by</div>
                            {likedUsers.map((u, i) => (
                                <div key={i} className="text-xs text-gray-700 border-b last:border-none py-1">
                                    {u.emp_name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Comment button */}
                <button
                    className="p-2 hover:text-blue-500 transition flex gap-2"
                    title="Comment"
                    onClick={() => setOpenCommentBox(!openCommentBox)}
                >
                    <MessageSquareMore /> {comments.length}
                </button>

                {/* Dislike button */}


                <div
                    className="relative"
                    onMouseEnter={() => setShowDisLikedUsers(true)}
                    onMouseLeave={() => setShowDisLikedUsers(false)}
                >
                    <button
                        className="p-2 transition flex gap-2"
                        onClick={() => handleReaction("dislike")}
                        title="Dislike"
                    >
                        <ThumbsDown
                            className={userReaction === "dislike" ? "text-gray-600 fill-current" : "text-gray-500"}
                        />
                        {dislikes}
                    </button>

                    {dislikedUsers.length > 0 && (
                        <div
                            className={`absolute right-0 bottom-full w-44 max-h-44 overflow-y-auto bg-white shadow-md rounded-md p-2 z-10 border border-gray-200 transition-all duration-200 ease-out ${showDisLikedUsers
                                ? "opacity-100 translate-y-1"
                                : "opacity-0 -translate-y-1 pointer-events-none"
                                }`}
                        >
                            <div className="text-xs text-gray-400 py-1">Disliked by</div>
                            {dislikedUsers.map((u, i) => (
                                <div key={i} className="text-xs text-gray-700 border-b last:border-none py-1">
                                    {u.emp_name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            {/* Comment Section */}
            {openCommentBox && (
                <CommentBoxModal
                    comments={comments}
                    comment={comment}
                    setComment={setComment}
                    loading={loading}
                    handleAddComment={handleAddComment}
                    setOpenCommentBox={setOpenCommentBox}
                    fetchComments={fetchComments}
                />
            )}
        </div>
    );
};

export default CommentActions;
