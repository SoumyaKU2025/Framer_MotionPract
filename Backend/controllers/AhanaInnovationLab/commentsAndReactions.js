const { pool1 } = require("../../dbConfig/connect");

const addComment = (req, res) => {
    const { request_id, request_type, emp_id, emp_name, comment } = req.body;

    if (!request_id || !request_type || !emp_id || !emp_name || !comment) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }

    try {
        // Step 1: Insert new comment
        pool1.query(
            `INSERT INTO request_comments (request_type, request_id, emp_id, emp_name, comment) VALUES (?, ?, ?, ?, ?)`,
            [request_type, request_id, emp_id, emp_name, comment],
            (err) => {
                if (err) return res.status(500).json({ success: false, message: "DB error adding comment" });

                // Step 2: Fetch all comments with reactions and replies (like getCommentsWithReactionsAndReplies)
                pool1.query(
                    `SELECT * FROM request_comments WHERE request_id = ? AND request_type = ? ORDER BY created_at DESC`,
                    [request_id, request_type],
                    (err, comments) => {
                        if (err) return res.status(500).json({ success: false, message: "DB error fetching comments" });
                        if (!comments.length) return res.json({ success: true, comments: [] });

                        const commentIds = comments.map(c => c.id);

                        // Get reactions for all comments
                        pool1.query(
                            `SELECT comment_id, type, COUNT(*) as count FROM comment_reactions WHERE comment_id IN (?) GROUP BY comment_id, type`,
                            [commentIds],
                            (err, reactions) => {
                                if (err) return res.status(500).json({ success: false, message: "DB error fetching reactions" });

                                // Get user reactions
                                pool1.query(
                                    `SELECT comment_id, type FROM comment_reactions WHERE comment_id IN (?) AND emp_id = ?`,
                                    [commentIds, emp_id],
                                    (err, userReactions) => {
                                        if (err) return res.status(500).json({ success: false, message: "DB error fetching user reactions" });

                                        // Get replies
                                        pool1.query(
                                            `SELECT * FROM comment_replies WHERE comment_id IN (?) ORDER BY created_at ASC`,
                                            [commentIds],
                                            (err, replies) => {
                                                if (err) return res.status(500).json({ success: false, message: "DB error fetching replies" });

                                                // Combine everything
                                                const commentsWithDetails = comments.map(c => {
                                                    const commentReactions = reactions.filter(r => r.comment_id === c.id);
                                                    const likes = commentReactions.find(r => r.type === 'like')?.count || 0;
                                                    const dislikes = commentReactions.find(r => r.type === 'dislike')?.count || 0;
                                                    const commentReplies = replies.filter(r => r.comment_id === c.id);
                                                    const userReaction = userReactions.find(r => r.comment_id === c.id)?.type || null;

                                                    return {
                                                        ...c,
                                                        likes,
                                                        dislikes,
                                                        userReaction,
                                                        replies: commentReplies
                                                    };
                                                });

                                                return res.status(200).json({
                                                    success: true,
                                                    message: "Comment added successfully",
                                                    comments: commentsWithDetails
                                                });
                                            }
                                        );
                                    }
                                );
                            }
                        );
                    }
                );
            }
        );
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};


const getCommentsWithReactionsAndReplies = (req, res) => {
    const { request_id, request_type, emp_id } = req.query;

    if (!request_id || !request_type || !emp_id) {
        return res.status(400).json({
            success: false,
            message: "request_id, request_type, and emp_id are required",
        });
    }

    try {
        // Step 1: Get all comments
        pool1.query(
            `SELECT * FROM request_comments WHERE request_id = ? AND request_type = ? ORDER BY created_at DESC`,
            [request_id, request_type],
            (err, comments) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({ success: false, message: "DB error fetching comments" });
                }

                if (!comments.length) {
                    return res.json({ success: true, comments: [] });
                }

                const commentIds = comments.map(c => c.id);

                // Step 2: Get reactions
                pool1.query(
                    `SELECT comment_id, emp_id, emp_name, type FROM comment_reactions WHERE comment_id IN (?)`,
                    [commentIds],
                    (err, reactions) => {
                        if (err) {
                            console.error(err);
                            return res.status(500).json({ success: false, message: "DB error fetching reactions" });
                        }

                        // Step 3: Get user reactions
                        pool1.query(
                            `SELECT comment_id, type FROM comment_reactions WHERE comment_id IN (?) AND emp_id = ?`,
                            [commentIds, emp_id],
                            (err, userReactions) => {
                                if (err) {
                                    console.error(err);
                                    return res.status(500).json({ success: false, message: "DB error fetching user reactions" });
                                }

                                // Step 4: Get replies
                                pool1.query(
                                    `SELECT * FROM comment_replies WHERE comment_id IN (?) ORDER BY created_at ASC`,
                                    [commentIds],
                                    (err, replies) => {
                                        if (err) {
                                            console.error(err);
                                            return res.status(500).json({ success: false, message: "DB error fetching replies" });
                                        }

                                        // Step 5: Combine everything
                                        const commentsWithDetails = comments.map(c => {
                                            const commentReactions = reactions.filter(r => r.comment_id === c.id);
                                            const likes = commentReactions.filter(r => r.type === 'like');
                                            const dislikes = commentReactions.filter(r => r.type === 'dislike');

                                            return {
                                                ...c,
                                                likes: likes.length,
                                                dislikes: dislikes.length,
                                                likedUsers: likes.map(r => ({ emp_id: r.emp_id, emp_name: r.emp_name })),
                                                dislikedUsers: dislikes.map(r => ({ emp_id: r.emp_id, emp_name: r.emp_name })),
                                                userReaction: userReactions.find(r => r.comment_id === c.id)?.type || null,
                                                replies: replies.filter(r => r.comment_id === c.id)
                                            };
                                        });

                                        res.json({ success: true, comments: commentsWithDetails });
                                    }
                                );
                            }
                        );
                    }
                );
            }
        );
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};


const addReaction = async (req, res) => {
    const { request_id, request_type, emp_id, emp_name, type } = req.body;

    try {
        await pool1.query(
            `SELECT * FROM ahana_innovation_lab.request_reactions WHERE request_type = ? AND request_id = ? AND emp_id = ?`,
            [request_type, request_id, emp_id],
            (err, results) => {
                if (err) {
                    console.error("Error checking reaction:", err);
                    return res.status(500).json({ message: "Database error" });
                }

                if (results.length > 0) {
                    const existingType = results[0].type;

                    if (existingType === type) {
                        // Remove the reaction
                        pool1.query(
                            `DELETE FROM ahana_innovation_lab.request_reactions 
             WHERE request_type = ? AND request_id = ? AND emp_id = ?`,
                            [request_type, request_id, emp_id],
                            (err) => {
                                if (err) return res.status(500).json({ message: "Database error" });
                                reactionCount(request_type, request_id, emp_id, res);
                            }
                        );
                    } else {
                        // Switch reaction type
                        pool1.query(
                            `UPDATE ahana_innovation_lab.request_reactions SET type = ?, created_at = CURRENT_TIMESTAMP 
             WHERE request_type = ? AND request_id = ? AND emp_id = ?`,
                            [type, request_type, request_id, emp_id],
                            (err) => {
                                if (err) return res.status(500).json({ message: "Database error" });
                                reactionCount(request_type, request_id, emp_id, res);
                            }
                        );
                    }
                } else {
                    // Add new reaction
                    pool1.query(
                        `INSERT INTO ahana_innovation_lab.request_reactions 
         (request_type, request_id, emp_id, emp_name, type)
         VALUES (?, ?, ?, ?, ?)`,
                        [request_type, request_id, emp_id, emp_name, type],
                        (err) => {
                            if (err) return res.status(500).json({ message: "Database error" });
                            reactionCount(request_type, request_id, emp_id, res);
                        }
                    );
                }
            }
        )
    } catch (err) {
        console.error("Unexpected server error:", err);
        res
            .status(500)
            .json({ success: false, message: "Something went wrong on the server" });
    }
}

const reactionCount = (request_type, request_id, emp_id, res) => {
    // Query 1: Get all reactions (for counts + user lists)
    const allReactionsQuery = `
        SELECT emp_id, emp_name, type
        FROM ahana_innovation_lab.request_reactions
        WHERE request_type = ? AND request_id = ?
    `;

    // Query 2: Get user's reaction
    const userQuery = `
        SELECT type 
        FROM ahana_innovation_lab.request_reactions
        WHERE request_type = ? AND request_id = ? AND emp_id = ?
        LIMIT 1
    `;

    // Get all reactions
    pool1.query(allReactionsQuery, [request_type, request_id], (err, allResults) => {
        if (err) {
            console.error("Error fetching all reactions:", err);
            return res.status(500).json({ message: "Database error while fetching reactions" });
        }

        // Separate liked and disliked users
        const likedUsers = allResults
            .filter(r => r.type === "like")
            .map(r => ({ emp_id: r.emp_id, emp_name: r.emp_name }));

        const dislikedUsers = allResults
            .filter(r => r.type === "dislike")
            .map(r => ({ emp_id: r.emp_id, emp_name: r.emp_name }));

        const likes = likedUsers.length;
        const dislikes = dislikedUsers.length;

        // If emp_id not passed, return counts + lists only
        if (!emp_id) {
            return res.json({
                success: true,
                likes,
                dislikes,
                likedUsers,
                dislikedUsers,
            });
        }

        // Get user’s reaction
        pool1.query(userQuery, [request_type, request_id, emp_id], (err2, userResults) => {
            if (err2) {
                console.error("Error fetching user reaction:", err2);
                return res.status(500).json({ message: "Database error while fetching user reaction" });
            }

            const userReaction = userResults[0]?.type || null;

            res.json({
                success: true,
                likes,
                dislikes,
                userReaction,
                likedUsers,
                dislikedUsers,
            });
        });
    });
};


const getReactionCounts = (req, res) => {
    try {
        const { request_id, request_type, emp_id } = req.query;

        if (!request_id || !request_type || !emp_id) {
            return res.status(400).json({
                success: false,
                message: "request_id, request_type, and emp_id are required",
            });
        }

        // 1. Get counts + user lists in one query
        const allReactionsQuery = `
            SELECT emp_id, emp_name, type
            FROM ahana_innovation_lab.request_reactions
            WHERE request_type = ? AND request_id = ?
        `;

        // 2. Get user's own reaction
        const userQuery = `
            SELECT type 
            FROM ahana_innovation_lab.request_reactions
            WHERE request_type = ? AND request_id = ? AND emp_id = ?
            LIMIT 1
        `;

        pool1.query(allReactionsQuery, [request_type, request_id], (err, allResults) => {
            if (err) {
                console.error("Error fetching all reactions:", err);
                return res.status(500).json({
                    success: false,
                    message: "Database error while fetching reactions",
                });
            }

            // Separate likes and dislikes
            const likedUsers = allResults
                .filter(r => r.type === "like")
                .map(r => ({ emp_id: r.emp_id, emp_name: r.emp_name }));

            const dislikedUsers = allResults
                .filter(r => r.type === "dislike")
                .map(r => ({ emp_id: r.emp_id, emp_name: r.emp_name }));

            const likes = likedUsers.length;
            const dislikes = dislikedUsers.length;

            // Get user's own reaction
            pool1.query(userQuery, [request_type, request_id, emp_id], (err2, userResults) => {
                if (err2) {
                    console.error("Error fetching user reaction:", err2);
                    return res.status(500).json({
                        success: false,
                        message: "Database error while fetching user reaction",
                    });
                }

                const userReaction = userResults[0]?.type || null;

                res.status(200).json({
                    success: true,
                    likes,
                    dislikes,
                    userReaction,
                    likedUsers,
                    dislikedUsers,
                });
            });
        });
    } catch (err) {
        console.error("Unexpected server error:", err);
        res.status(500).json({
            success: false,
            message: "Something went wrong on the server",
        });
    }
};



const addCommentReaction = (req, res) => {
    const { comment_id, emp_id, emp_name, type } = req.body;

    pool1.query(
        `SELECT * FROM comment_reactions WHERE comment_id = ? AND emp_id = ?`,
        [comment_id, emp_id],
        (err, results) => {
            if (err) return res.status(500).json({ message: "DB error" });

            if (results.length > 0) {
                const existingType = results[0].type;
                if (existingType === type) {
                    // Remove reaction
                    pool1.query(
                        `DELETE FROM comment_reactions WHERE comment_id = ? AND emp_id = ?`,
                        [comment_id, emp_id],
                        () => getCommentReactionCounts(comment_id, res)
                    );
                } else {
                    // Update reaction type
                    pool1.query(
                        `UPDATE comment_reactions SET type = ?, created_at = CURRENT_TIMESTAMP WHERE comment_id = ? AND emp_id = ?`,
                        [type, comment_id, emp_id],
                        () => getCommentReactionCounts(comment_id, res)
                    );
                }
            } else {
                // Add new reaction
                pool1.query(
                    `INSERT INTO comment_reactions (comment_id, emp_id, emp_name, type) VALUES (?, ?, ?, ?)`,
                    [comment_id, emp_id, emp_name, type],
                    () => getCommentReactionCounts(comment_id, res)
                );
            }
        }
    );
};

const getCommentReactionCounts = (comment_id, res) => {
    pool1.query(
        `SELECT SUM(type='like') AS likes, SUM(type='dislike') AS dislikes FROM comment_reactions WHERE comment_id = ?`,
        [comment_id],
        (err, results) => {
            if (err) return res.status(500).json({ message: "DB error" });
            const { likes, dislikes } = results[0];
            res.json({ success: true, likes: likes || 0, dislikes: dislikes || 0 });
        }
    );
};


const addCommentReply = (req, res) => {
    const { comment_id, emp_id, emp_name, reply } = req.body;

    pool1.query(
        `INSERT INTO comment_replies (comment_id, emp_id, emp_name, reply) VALUES (?, ?, ?, ?)`,
        [comment_id, emp_id, emp_name, reply],
        (err) => {
            if (err) return res.status(500).json({ message: "DB error" });

            pool1.query(
                `SELECT * FROM comment_replies WHERE comment_id = ? ORDER BY created_at ASC`,
                [comment_id],
                (err, results) => {
                    if (err) return res.status(500).json({ message: "DB error" });
                    res.json({ success: true, replies: results });
                }
            );
        }
    );
};


module.exports = {
    addComment,
    getCommentsWithReactionsAndReplies,
    addReaction,
    getReactionCounts,
    addCommentReaction,
    addCommentReply
};