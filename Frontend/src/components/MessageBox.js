import { MessageCircleMore, SendHorizontal, X } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';
import { customFetch } from '../utils/customFetch';
import { useGlobalContext } from '../Context/UserContext';
import { groupMessagesByDate } from '../utils/groupMessageByDate';

const MessageBox = ({ request_id, request_type }) => {
    const { user } = useGlobalContext();

    const [openChat, setOpenChat] = useState(false);
    const [messages, setMessages] = useState([]);
    const [messageText, setMessageText] = useState('');
    const [unreadCount, setUnreadCount] = useState(0);
    const messagesEndRef = useRef(null);

    // 🔹 Scroll to bottom whenever messages update
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // 🔹 Poll unread count every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            if (document.hidden) return;
            if (!openChat) fetchUnreadCount();
            else fetchMessages();
        }, 5000);

        return () => clearInterval(interval);
    }, [openChat]);

    // 🔹 Fetch messages when chat opens
    useEffect(() => {
        if (openChat) {
            fetchMessages();
        }
        markMessagesSeen();
    }, [openChat]);

    // 🔹 Fetch messages
    const fetchMessages = async () => {
        try {
            const res = await customFetch.get("/getMessages", {
                params: { request_id, request_type }
            });
            if (res.data.status === "success") {
                const mapped = res.data.messages.map(msg => ({
                    id: msg.message_id,
                    sender: msg.sender_type,
                    emp_id: msg.emp_id,
                    emp_name: msg.emp_name,
                    text: msg.message,
                    created_at: msg.created_at
                }));
                setMessages(mapped);
            }
        } catch (err) {
            console.error("Error fetching messages:", err);
        }
    };

    // 🔹 Mark messages as seen
    const markMessagesSeen = async () => {
        try {
            await customFetch.post("/markAsSeen", {
                request_id,
                request_type,
                emp_id: user.emp_id
            });
            setUnreadCount(0);
        } catch (err) {
            console.error("Error marking messages as seen:", err);
        }
    };

    // 🔹 Fetch unread count
    const fetchUnreadCount = async () => {
        try {
            const res = await customFetch.get("/unreadCount", {
                params: { request_id, request_type, emp_id: user.emp_id }
            });
            if (res.data.status === "success") {
                setUnreadCount(res.data.unread_count);
            }
        } catch (err) {
            console.error("Error fetching unread count:", err);
        }
    };

    // 🔹 Send message
    const handleSend = async () => {
        if (!messageText.trim()) return;

        const payload = {
            request_id,
            request_type,
            sender_type: user.designation === "Admin" ? "Admin" : "User",
            emp_id: user.emp_id,
            emp_name: user.emp_name,
            message: messageText
        };

        // Optimistic UI
        const tempMessage = {
            id: Math.random(), // temporary
            sender: payload.sender_type,
            emp_id: payload.emp_id,
            emp_name: payload.emp_name,
            text: messageText,
            created_at: new Date().toISOString()
        };
        setMessages(prev => [...prev, tempMessage]);
        setMessageText('');

        try {
            const res = await customFetch.post("/addNote", payload);
            if (!(res.status === 201 || res.data.status === "success")) {
                fetchMessages();
            }
        } catch (err) {
            console.error("Error sending message:", err);
        }
    };

    // 🔹 Open chat
    const openThisChat = () => {
        setOpenChat(true);
        // Optional: notify other components if needed
    };

    return (
        <>
            {/* Floating button */}
            <button
                onClick={openThisChat}
                className="relative bg-[#8676EA] text-white p-2 rounded-lg shadow-lg hover:bg-[#8676EA]"
            >
                <MessageCircleMore size={18} />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center">
                        {unreadCount}
                    </span>
                )}
            </button>

            {/* Chatbox overlay */}
            {openChat && (
                <>
                    <div className="fixed inset-0 bg-black bg-opacity-50 z-10"></div>
                    <div className="fixed bottom-10 right-10 w-80 h-96 bg-white shadow-lg flex flex-col rounded-lg z-50">
                        {/* Header */}
                        <div className="flex justify-between items-center bg-[#8676EA] text-white p-2 rounded-t-lg">
                            <span>Chat</span>
                            <button onClick={() => setOpenChat(false)}><X size={18} /></button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-2 overflow-y-auto flex flex-col space-y-5 bg-gray-50">
                            {messages.length === 0 ? (
                                <div className="text-gray-400 text-sm text-center mt-4">No messages yet</div>
                            ) : (
                                Object.entries(groupMessagesByDate(messages)).map(([dateLabel, msgs]) => (
                                    <div key={dateLabel} className="flex flex-col gap-6">
                                        <div className="text-center text-xs text-gray-500 font-medium">{dateLabel}</div>
                                        {msgs.map(msg => (
                                            <div
                                                key={msg.id}
                                                className={`px-2 py-1 rounded-lg w-[70%] break-words ${msg.emp_id === user.emp_id ? 'bg-[#cbc5ff] self-end' : 'bg-gray-200 self-start'}`}
                                            >
                                                <div className="text-xs font-semibold text-gray-700">{msg.emp_name}</div>
                                                <div>{msg.text}</div>
                                                <div className="text-[10px] text-gray-500 text-right">
                                                    {new Date(msg.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ))
                            )}
                            <div ref={messagesEndRef}></div>
                        </div>

                        {/* Input */}
                        <div className="flex p-2 gap-2">
                            <textarea
                                rows={1}
                                className="flex-1 border rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-[#8676EA] resize-none"
                                placeholder="Type a message..."
                                value={messageText}
                                onChange={e => setMessageText(e.target.value)}
                                onKeyDown={e => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                            />
                            <button onClick={handleSend} className="bg-[#8676EA] text-white px-3 py-1 rounded-lg hover:bg-[#8676EA]">
                                <SendHorizontal size={16} />
                            </button>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default MessageBox;
