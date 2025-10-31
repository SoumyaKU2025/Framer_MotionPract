const { pool1 } = require("../../dbConfig/connect");
const { automationCreationMail } = require("../../emailConfig/mailConfig");

const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

const uploadFields = upload.fields([
  { name: "process_chart_file", maxCount: 1 },
]);

// const createAutomationReq = async (req, res) => {
//   try {
//     uploadFields(req, res, async function (err) {
//       if (err) {
//         console.log("Process chart file upload error", err);
//         return res.status(500).json({ error: "Process chart file upload failed." });
//       }

//       const automationReq_data = req.body;
//       const processChartFile = req.files["process_chart_file"] ? req.files["process_chart_file"][0] : null;

//       try {
//         // Insert innovation data into the database
//           await pool1.query(
//               `INSERT INTO automation_requests(
//                 emp_id, emp_name, process_name, process_description, process_chart_file, request_for, manual_effort_hours, manual_expenses, 
//                 status, created_by, created_at, groupName ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)`,
//               [
//                   automationReq_data.emp_id,
//                   automationReq_data.emp_name,
//                   automationReq_data.process_name,
//                   automationReq_data.process_description,
//                   processChartFile ? processChartFile.originalname : null,
//                   automationReq_data.request_for,
//                   automationReq_data.manual_effort_hours,
//                   automationReq_data.manual_expenses,
//                   automationReq_data.status || 'Pending',
//                   automationReq_data.created_by,
//                   automationReq_data.groupName,
//               ]
//           );


//         // Fetch employee details with a callback query
//         pool1.query(
//           `SELECT emp_id, emp_email, emp_name FROM master.emp WHERE emp_id = ?`,
//           [automationReq_data.emp_id],
//           (error, results) => {
//             if (error) {
//               console.error("Database query error:", error.message);
//               return res.status(500).json({ error: "Database query failed." });
//             }

//             if (!results || results.length === 0) {
//               console.error("Employee details not found in master emp table.");
//               return res.status(404).json({ error: "Employee details not found." });
//             }

//             // Extract emp_email and emp_name
//             const emp_email = results[0].emp_email;
//             const emp_name = results[0].emp_name;

//             console.log("emp_email:", emp_email);
//             console.log("emp_name:", emp_name);

//             // Send email
//             innovationsUpdatemail(emp_email, emp_name);

//             // Return response after sending email
//             return res.status(200).json({
//               status: "Success",
//               automationReq_data: {
//                 ...automationReq_data,
//                 process_chart_file: processChartFile ? processChartFile.originalname : null,
//                 created_at: new Date().toISOString(),
//               },
//             });
//           }
//         );
//       } catch (error) {
//         console.error("Database error:", error.message);
//         return res.status(500).json({ error: "Database error." });
//       }
//     });
//   } catch (error) {
//     console.error("Error in CreateAutomationRequest:", error);
//     return res.status(500).json({ error: "Internal server error." });
//   }
// };

const createAutomationReq = (req, res) => {
  try {
    uploadFields(req, res, function (err) {
      if (err) {
        console.error("File upload error:", err);
        return res.status(500).json({ error: "File upload failed." });
      }

      const automationReq_data = req.body;
      const processChartFile = req.files["process_chart_file"] ? req.files["process_chart_file"][0] : null;

      // Cast numeric fields
      const manualEffort = parseFloat(automationReq_data.manual_effort_hours) || 0;
      const manualExpenses = parseFloat(automationReq_data.manual_expenses) || 0;

      // INSERT query
      const sql = `INSERT INTO automation_requests(
        emp_id, emp_name, process_name, process_description, process_chart_file,
        request_for, manual_effort_hours, manual_expenses,
        status, created_by, created_at, groupName
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)`;

      const values = [
        automationReq_data.emp_id,
        automationReq_data.emp_name,
        automationReq_data.process_name,
        automationReq_data.process_description,
        processChartFile ? processChartFile.originalname : null,
        automationReq_data.request_for,
        manualEffort,
        manualExpenses,
        automationReq_data.status || "Under Review",
        automationReq_data.created_by,
        automationReq_data.groupName,
      ];

      pool1.query(sql, values, (insertErr, insertResult) => {
        if (insertErr) {
          console.error("Database insert error:", insertErr);
          return res.status(500).json({ error: "Database insert failed." });
        }

        // Fetch employee details
        pool1.query(
          `SELECT emp_id, emp_email, emp_name FROM master.emp WHERE emp_id = ?`,
          [automationReq_data.emp_id],
          (selectErr, results) => {
            if (selectErr) {
              console.error("Database query error:", selectErr);
              return res.status(500).json({ error: "Database query failed." });
            }

            if (!results || results.length === 0) {
              return res.status(404).json({ error: "Employee not found." });
            }

            const { emp_email, emp_name } = results[0];
            console.log("emp_email:", emp_email, "emp_name:", emp_name);

            // Send email
            automationCreationMail(emp_email, emp_name);

            return res.status(200).json({
              status: "Success",
              automationReq_data: {
                ...automationReq_data,
                process_chart_file: processChartFile ? processChartFile.originalname : null,
                created_at: new Date().toISOString(),
              },
            });
          }
        );
      });
    });
  } catch (error) {
    console.error("Internal server error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};


const viewuserAutomationReq = async (req, res) => {
  const { emp_id } = req.params;

  await pool1.query(
    `SELECT * FROM ahana_innovation_lab.automation_requests 
         WHERE emp_id = ? 
         ORDER BY created_at DESC;`,
    [emp_id],
    (error, result) => {
      if (error) {
        return res.status(500).send("Unable to connect");
      }
      return res.status(200).json({ result });
    }
  );
};

const acceptAutomationReq = async (req, res) => {
  const { request_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    console.log(request_id);
    const result = await pool1.query(
      `UPDATE automation_requests SET status = "Accepted", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE request_id = ?`,
      [A2I_response_id, A2I_response_name, request_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const onholdAutomationReq = async (req, res) => {
  const { request_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE automation_requests SET status = "On Hold", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE request_id = ?`,
      [A2I_response_id, A2I_response_name, request_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const rejectAutomationReq = async (req, res) => {
  const { request_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE automation_requests SET status = "Rejected", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE request_id = ?`,
      [A2I_response_id, A2I_response_name, request_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const inProgressAutomationReq = async (req, res) => {
  const { request_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE automation_requests SET status = "In Progress", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE request_id = ?`,
      [A2I_response_id, A2I_response_name, request_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
}

const completedAutomationReq = async (req, res) => {
  const { request_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE automation_requests SET status = "Completed", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE request_id = ?`,
      [A2I_response_id, A2I_response_name, request_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
}

const viewallAutomationReq = async (req, res) => {
  await pool1.query(
    `SELECT * FROM ahana_innovation_lab.automation_requests
     ORDER BY created_at DESC;`,
    (error, result) => {
      if (error) {
        return res.send("Unable to connect").status(500);
      }
      return res.json({ result }).status(200);
    }
  );
};

const getAutomationReqCount = (req, res) => {
  pool1.query(
    `SELECT COUNT(*) AS Accepted FROM ahana_innovation_lab.automation_requests WHERE status = "Accepted"`,
    (err, acceptedCount) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          error: "Something went wrong while retrieving Accepted count",
        });
      }

      pool1.query(
        `SELECT COUNT(*) AS Rejected FROM ahana_innovation_lab.automation_requests WHERE STATUS = "Rejected"`,
        (err, rejectedCount) => {
          if (err) {
            console.error(err);
            return res.status(500).json({
              error: "Something went wrong while retrieving Rejected count",
            });
          }

          pool1.query(
            `SELECT COUNT(*) AS OnHold FROM ahana_innovation_lab.automation_requests WHERE STATUS = "On Hold"`,
            (err, onHoldCount) => {
              if (err) {
                console.error(err);
                return res.status(500).json({
                  error: "Something went wrong while retrieving On Hold count",
                });
              }

              pool1.query(
                `SELECT COUNT(*) AS Pending FROM ahana_innovation_lab.automation_requests WHERE STATUS = "Pending"`,
                (err, pendingCount) => {
                  if (err) {
                    console.error(err);
                    return res.status(500).json({
                      error: "Something went wrong while retrieving Pending count",
                    });
                  }

                  res.status(200).json({
                    Accepted: acceptedCount[0].Accepted,
                    Rejected: rejectedCount[0].Rejected,
                    OnHold: onHoldCount[0].OnHold,
                    Pending: pendingCount[0].Pending,
                  });
                }
              );
            }
          );
        }
      );
    }
  );
};

const viewApprovedAutomationReq = async (req, res) => {
  await pool1.query(
    `SELECT request_id, emp_id, emp_name, process_description, process_chart_file, request_for, manual_effort_hours, 
     manual_expenses, status, created_by, groupName, created_at
     FROM ahana_innovation_lab.automation_requests
     WHERE status = "Accepted" 
     ORDER BY created_at DESC;`,
    (error, result) => {
      if (error) {
        return res.status(500).send("Unable to connect");
      }
      return res.status(200).json({ result });
    }
  );
};

const viewuserAutomationReqDatewise = async (req, res) => {
  const { startDate, endDate } = req.params;

  await pool1.query(
    `SELECT request_id, emp_id, emp_name, process_description, process_chart_file, request_for, manual_effort_hours, 
     manual_expenses, status, created_by, groupName, created_at
     FROM ahana_innovation_lab.automation_requests
     WHERE created_at BETWEEN '${startDate}' AND '${endDate}'`,
    (error, result) => {
      if (error) {
        console.error("Database error:", error);
        return res.status(500).json({ error: "Unable to connect" });
      }
      return res.status(200).json({ result });
    }
  );
};

const userAutomationReqDatewise = async (req, res) => {
  const { startDate, endDate, emp_id } = req.params;

  await pool1.query(
    `SELECT request_id, emp_id, emp_name, process_description, process_chart_file, request_for, manual_effort_hours, 
     manual_expenses, status, created_by, groupName, created_at
     FROM ahana_innovation_lab.automation_requests
     WHERE emp_id = '${emp_id}' AND created_at BETWEEN '${startDate}' AND '${endDate}'`,
    (error, result) => {
      if (error) {
        console.error("Database error:", error);
        return res.status(500).json({ error: "Unable to connect" });
      }
      return res.status(200).json({ result });
    }
  );
};

const approvedAutomationReqDatewise = async (req, res) => {
  const { startDate, endDate } = req.params;

  await pool1.query(
    `SELECT request_id, emp_id, emp_name, process_description, process_chart_file, request_for, manual_effort_hours, 
     manual_expenses, status, created_by, groupName, created_at
     FROM ahana_innovation_lab.automation_requests
     WHERE status = "Accepted" AND created_at BETWEEN '${startDate}' AND '${endDate}'`,
    (error, result) => {
      if (error) {
        console.error("Database error:", error);
        return res.status(500).json({ error: "Unable to connect" });
      }
      return res.status(200).json({ result });
    }
  );
};

const editAutomationReq = async (req, res) => {
  try {
    uploadFields(req, res, (err) => {
      if (err) return res.status(500).json({ error: "File upload failed" });

      const updatedAutomationReq = req.body;
      const newFile = req.files?.process_chart_file
        ? req.files.process_chart_file[0].originalname
        : null;

      let sql, params;

      if (newFile) {
        // Case 1: new file uploaded → move old file to previous_file
        sql = `
          UPDATE ahana_innovation_lab.automation_requests
          SET process_name = ?, process_description = ?, 
              previous_file = process_chart_file, 
              process_chart_file = ?, request_for = ?,
              manual_effort_hours = ?, manual_expenses = ?
          WHERE request_id = ?
        `;

        params = [
          updatedAutomationReq.process_name,
          updatedAutomationReq.process_description,
          newFile,
          updatedAutomationReq.request_for,
          updatedAutomationReq.manual_effort_hours,
          updatedAutomationReq.manual_expenses,
          updatedAutomationReq.request_id
        ];
      } else {
        // Case 2: no new file → keep file columns as is
        sql = `
          UPDATE ahana_innovation_lab.automation_requests
          SET process_name = ?, process_description = ?, 
              request_for = ?, manual_effort_hours = ?, manual_expenses = ?
          WHERE request_id = ?
        `;

        params = [
          updatedAutomationReq.process_name,
          updatedAutomationReq.process_description,
          updatedAutomationReq.request_for,
          updatedAutomationReq.manual_effort_hours,
          updatedAutomationReq.manual_expenses,
          updatedAutomationReq.request_id
        ];
      }

      pool1.query(sql, params, (error, result) => {
        if (error) {
          console.error(error);
          return res.status(500).json({ error: "Error updating Automation Request" });
        }

        res.json({ message: "Automation Request updated successfully", affectedRows: result.affectedRows });
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error updating Automation Request" });
  }
};

const addAutomationRemark = async (req, res) => {
  try {
    const { reason, request_id } = req.body;

    await pool1.query(
      `UPDATE automation_requests SET remarks = ? WHERE request_id = ?`,
      [reason, request_id]
    );
    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
}

module.exports = {
  createAutomationReq,
  viewuserAutomationReq,
  acceptAutomationReq,
  onholdAutomationReq,
  rejectAutomationReq,
  viewallAutomationReq,
  getAutomationReqCount,
  viewApprovedAutomationReq,
  viewuserAutomationReqDatewise,
  userAutomationReqDatewise,
  approvedAutomationReqDatewise,
  editAutomationReq,
  inProgressAutomationReq,
  completedAutomationReq,
  addAutomationRemark
};