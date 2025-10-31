const { pool1 } = require("../../dbConfig/connect");

const addNote = async (req, res) => {
    const { request_id, request_type, sender_type, emp_id, emp_name, message } = req.body;

    try {
        if (!request_type || !request_id || !sender_type || !emp_id || !emp_name || !message) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        await pool1.query(
            `INSERT INTO request_notes (request_type, request_id, sender_type, emp_id, emp_name, message) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [request_type, request_id, sender_type, emp_id, emp_name, message]
        );
        res.status(201).json({ status: "success", message: "Note added successfully" });

    } catch (error) {
        console.error("Error adding note:", err);
        res.status(500).json({ error: "Internal server error" });
    }
}

const getMessages = (req, res) => {
  const { request_id, request_type } = req.query;

  if (!request_id || !request_type) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  pool1.query(`SELECT message_id, sender_type, emp_id, emp_name, message, created_at
    FROM request_notes
    WHERE request_id = ? AND request_type = ?
    ORDER BY created_at ASC`, 
    [request_id, request_type], 
    (err, results) => {
    if (err) {
      console.error('Error fetching notes:', err);
      return res.status(500).json({ error: 'Server error' });
    }

    res.json({ status: 'success', messages: results });
  });
};

const markAsSeen = (req, res) => {
  const { request_id, request_type, emp_id } = req.body;
  if (!request_id || !request_type || !emp_id) return res.status(400).json({ error: "Missing fields" });

  pool1.query(
    `SELECT message_id FROM request_notes WHERE request_id = ? AND request_type = ?`,
    [request_id, request_type],
    (err, messages) => {
      if (err) return res.status(500).json({ error: "Server error" });

      if (!messages.length) return res.json({ status: "success", message: "No messages to mark" });

      const values = messages.map(m => [m.message_id, emp_id]);
      pool1.query(`INSERT IGNORE INTO request_message_reads (message_id, emp_id) VALUES ?`, [values], (err2) => {
        if (err2) return res.status(500).json({ error: "Server error" });
        res.json({ status: "success", message: "Messages marked as seen" });
      });
    }
  );
};

const getUnreadCount = (req, res) => {
  const { request_id, request_type, emp_id } = req.query;
  if (!request_id || !request_type || !emp_id) return res.status(400).json({ error: "Missing fields" });

  pool1.query(
    `SELECT COUNT(*) AS unread_count
     FROM request_notes rn
     WHERE rn.request_id = ? AND rn.request_type = ?
       AND rn.emp_id != ?
       AND rn.message_id NOT IN (SELECT message_id FROM request_message_reads WHERE emp_id = ?)`,
    [request_id, request_type, emp_id, emp_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Server error" });
      res.json({ status: "success", unread_count: result[0].unread_count || 0 });
    }
  );
};

module.exports = {
    addNote,
    getMessages,
    markAsSeen,
    getUnreadCount
};