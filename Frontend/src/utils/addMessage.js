import { customFetch } from "./customFetch";

export const addMessage = async (id, type, user, reason) => {
    try {
        const payload = {
            request_id: id,
            request_type: type,
            sender_type: user.designation === "Admin" ? "Admin" : "User",
            emp_id: user.emp_id,
            emp_name: user.emp_name,
            message: reason
        };

        const response = await customFetch.post("/addNote", payload)
    } catch (error) {
        console.error(error);
    }
}