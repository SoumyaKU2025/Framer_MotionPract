const { pool1 } = require("../../dbConfig/connect");
const { enthusiastCreationMail } = require("../../emailConfig/mailConfig");

const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

const uploadFields = upload.fields([
  { name: "certificateFile", maxCount: 1 },
]);

const createEnthusiasts = (req, res) => {
  try {
    uploadFields(req, res, function (err) {
      if (err) {
        console.error("File upload error:", err);
        return res.status(500).json({ error: "File upload failed." });
      }

      const enthusiastData = req.body;
      const certificateFile = req.files["certificateFile"] ? req.files["certificateFile"][0] : null;

      // INSERT query
      const sql = `INSERT INTO ai_enthusiasts (
        emp_id, emp_name, skills_profile, ai_tools_known, automation_experience,
        automation_description, time_available_daily, expertise_level, status,
        created_by, created_at, groupName, haveCertificate, certificateFile
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?, ?);`;

      const values = [
        enthusiastData.emp_id,
        enthusiastData.emp_name,
        enthusiastData.skills_profile,
        enthusiastData.ai_tools_known || null,
        enthusiastData.automation_experience,
        enthusiastData.automation_description || null,
        enthusiastData.time_available_daily,
        enthusiastData.expertise_level,
        enthusiastData.status || "Under Review",
        enthusiastData.created_by,
        enthusiastData.groupName || null,
        enthusiastData.haveCertificate,
        certificateFile ? certificateFile.originalname : null,
      ];

      pool1.query(sql, values, (insertErr, insertResult) => {
        if (insertErr) {
          console.error("Database insert error:", insertErr);
          return res.status(500).json({ error: "Database insert failed." });
        }

        // Fetch employee details
        pool1.query(
          `SELECT emp_id, emp_email, emp_name FROM master.emp WHERE emp_id = ?`,
          [enthusiastData.emp_id],
          (selectErr, results) => {
            if (selectErr) {
              console.error("Database query error:", selectErr);
              return res.status(500).json({ error: "Database query failed." });
            }

            if (!results || results.length === 0) {
              return res.status(404).json({ error: "Employee details not found." });
            }

            const { emp_email, emp_name } = results[0];
            console.log("emp_email:", emp_email, "emp_name:", emp_name);

            // Send email notification
            enthusiastCreationMail(emp_email, emp_name);

            return res.status(200).json({
              status: "Success",
              enthusiastData: {
                ...enthusiastData,
                certificateFile: certificateFile ? certificateFile.originalname : null,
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

const viewuserEnthusiasts = async (req, res) => {
    const { emp_id } = req.params;

    await pool1.query(
        `SELECT * FROM ahana_innovation_lab.ai_enthusiasts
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

const inReviewEnthusiasts = async (req, res) => {
  const { enthusiasts_id } = req.params;
  try {
    console.log(enthusiasts_id);
    const result = await pool1.query(
      `UPDATE ai_enthusiasts SET status = "In Review" WHERE enthusiasts_id = ?`,
      [enthusiasts_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const acceptEnthusiasts = async (req, res) => {
  const { enthusiasts_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    console.log(enthusiasts_id);
    const result = await pool1.query(
      `UPDATE ai_enthusiasts SET status = "Accepted", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE enthusiasts_id = ?`,
       [A2I_response_id, A2I_response_name, enthusiasts_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const rejectEnthusiasts = async (req, res) => {
  const { enthusiasts_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE ai_enthusiasts SET status = "Rejected", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE enthusiasts_id = ?`,
       [A2I_response_id, A2I_response_name, enthusiasts_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const onholdEnthusiasts = async (req, res) => {
  const { enthusiasts_id } = req.params;
  try {
    const result = await pool1.query(
      `UPDATE ai_enthusiasts SET status = "On Hold" WHERE enthusiasts_id = ?`,
      [enthusiasts_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const viewallEnthusiasts = async (req, res) => {
  await pool1.query(
    `SELECT * FROM ahana_innovation_lab.ai_enthusiasts
     ORDER BY created_at DESC;`,
    (error, result) => {
      if (error) {
        return res.send("Unable to connect").status(500);
      }
      return res.json({ result }).status(200);
    }
  );
};

const getEnthusiastsCount = (req, res) => {
  pool1.query(
    `SELECT COUNT(*) AS Accepted FROM ahana_innovation_lab.ai_enthusiasts WHERE status = "Accepted"`,
    (err, acceptedCount) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          error: "Something went wrong while retrieving Accepted count",
        });
      }

      pool1.query(
        `SELECT COUNT(*) AS Rejected FROM ahana_innovation_lab.ai_enthusiasts WHERE STATUS = "Rejected"`,
        (err, rejectedCount) => {
          if (err) {
            console.error(err);
            return res.status(500).json({
              error: "Something went wrong while retrieving Rejected count",
            });
          }

          pool1.query(
            `SELECT COUNT(*) AS OnHold FROM ahana_innovation_lab.ai_enthusiasts WHERE STATUS = "On Hold"`,
            (err, onHoldCount) => {
              if (err) {
                console.error(err);
                return res.status(500).json({
                  error: "Something went wrong while retrieving On Hold count",
                });
              }

              pool1.query(
                `SELECT COUNT(*) AS Pending FROM ahana_innovation_lab.ai_enthusiasts WHERE STATUS = "Pending"`,
                (err, pendingCount) => {
                  if (err) {
                    console.error(err);
                    return res.status(500).json({
                      error: "Something went wrong while retrieving Pending count",
                    });
                  }

                  pool1.query(
                    `SELECT COUNT(*) AS InReview FROM ahana_innovation_lab.ai_enthusiasts WHERE STATUS = "In Review"`,
                    (err, inReviewCount) => {
                      if (err) {
                        console.error(err);
                        return res.status(500).json({
                          error: "Something went wrong while retrieving In Review count",
                        });
                      }

                      res.status(200).json({
                        Accepted: acceptedCount[0].Accepted,
                        Rejected: rejectedCount[0].Rejected,
                        OnHold: onHoldCount[0].OnHold,
                        Pending: pendingCount[0].Pending,
                        InReview: inReviewCount[0].InReview,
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
};

const viewApprovedEnthusiasts = async (req, res) => {
    await pool1.query(
        `SELECT enthusiasts_id, emp_id, emp_name, skills_profile, ai_tools_known, automation_experience,
         automation_description, time_available_daily, expertise_level, groupName, created_at, status, created_by
         FROM ahana_innovation_lab.ai_enthusiasts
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

const viewUserEnthusiastsDatewise = async (req, res) => {
  const { startDate, endDate } = req.params;

  await pool1.query(
    `SELECT enthusiasts_id, emp_id, emp_name, skills_profile, ai_tools_known, automation_experience,
     automation_description, time_available_daily, expertise_level, groupName, created_at, status, created_by
     FROM ahana_innovation_lab.ai_enthusiasts
     WHERE created_at BETWEEN ? AND ?`,
    [startDate, endDate],
    (error, result) => {
      if (error) {
        console.error("Database error:", error);
        return res.status(500).json({ error: "Unable to connect" });
      }
      return res.status(200).json({ result });
    }
  );
};

const userEnthusiastsDatewise = async (req, res) => {
    const { startDate, endDate, emp_id } = req.params;

    await pool1.query(
        `SELECT enthusiasts_id, emp_id, emp_name, skills_profile, ai_tools_known, automation_experience,
         automation_description, time_available_daily, expertise_level, groupName, created_at, status, created_by
         FROM ahana_innovation_lab.ai_enthusiasts
         WHERE emp_id = ? AND created_at BETWEEN ? AND ?`,
        [emp_id, startDate, endDate],
        (error, result) => {
            if (error) {
                console.error("Database error:", error);
                return res.status(500).json({ error: "Unable to connect" });
            }
            return res.status(200).json({ result });
        }
    );
};

const approvedEnthusiastsDatewise = async (req, res) => {
    const { startDate, endDate } = req.params;

    await pool1.query(
        `SELECT enthusiasts_id, emp_id, emp_name, skills_profile, ai_tools_known, automation_experience,
         automation_description, time_available_daily, expertise_level, groupName, created_at, status, created_by
         FROM ahana_innovation_lab.ai_enthusiasts
         WHERE status = "Accepted" AND created_at BETWEEN ? AND ?`,
        [startDate, endDate],
        (error, result) => {
            if (error) {
                console.error("Database error:", error);
                return res.status(500).json({ error: "Unable to connect" });
            }
            return res.status(200).json({ result });
        }
    );
};

const editEnthusiast = (req, res) => {
  try {
    uploadFields(req, res, function (err) {
      if (err) {
        console.error("File upload error:", err);
        return res.status(500).json({ error: "File upload failed." });
      }

      const updatedEnthusiast = req.body;
      if (!updatedEnthusiast.enthusiasts_id) {
        return res.status(400).json({ error: "Missing enthusiasts_id" });
      }

      const certificateFile = req.files["certificateFile"] ? req.files["certificateFile"][0] : null;

      const sql = `
        UPDATE ahana_innovation_lab.ai_enthusiasts
        SET skills_profile = ?, ai_tools_known = ?, automation_experience = ?, automation_description = ?,
            time_available_daily = ?, expertise_level = ?, haveCertificate = ?, certificateFile = ?
        WHERE enthusiasts_id = ?
      `;

      const params = [
        updatedEnthusiast.skills_profile,
        updatedEnthusiast.ai_tools_known,
        updatedEnthusiast.automation_experience,
        updatedEnthusiast.automation_description,
        updatedEnthusiast.time_available_daily,
        updatedEnthusiast.expertise_level,
        updatedEnthusiast.haveCertificate || 0,
        certificateFile ? certificateFile.originalname : updatedEnthusiast.certificateFile || null,
        updatedEnthusiast.enthusiasts_id,
      ];

      pool1.query(sql, params, (error, result) => {
        if (error) {
          console.error(error);
          return res.status(500).json({ error: "Error updating AI Enthusiast" });
        }

        res.json({
          message: "AI Enthusiast updated successfully",
          affectedRows: result.affectedRows,
          updatedData: {
            ...updatedEnthusiast,
            certificateFile: certificateFile ? certificateFile.originalname : updatedEnthusiast.certificateFile || null
          }
        });
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error." });
  }
};



const addEnthusiastRemark = async (req, res) => {
  try {
    const { reason, enthusiasts_id } = req.body;

    await pool1.query(
      `UPDATE ai_enthusiasts SET remarks = ? WHERE enthusiasts_id = ?`,
      [reason, enthusiasts_id]
    );
    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
}


module.exports = {
    createEnthusiasts,
    viewuserEnthusiasts,
    inReviewEnthusiasts,
    acceptEnthusiasts,
    rejectEnthusiasts,
    onholdEnthusiasts,
    viewallEnthusiasts,
    getEnthusiastsCount,
    viewApprovedEnthusiasts,
    viewUserEnthusiastsDatewise,
    userEnthusiastsDatewise,
    approvedEnthusiastsDatewise,
    editEnthusiast,
    addEnthusiastRemark
};