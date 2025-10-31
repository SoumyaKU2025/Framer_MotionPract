const { pool, pool1 } = require("../../dbConfig/connect");
const { innovationsUpdatemail } = require("../../emailConfig/mailConfig");

const ahanainnovationLogin = async (req, res) => {
  let { emp_email, emp_password } = req.body.userData;

  await pool1.query(
    `select emp_email,emp_pwd,emp_id,u_id from master.emp where emp_email = "${emp_email}" and flag="Active"`,
    (error, result) => {
      if (error) {
        return res.json({ error: error }).status(404);
      }

      if (result.length === 0) {
        return res.json({ result: "Invalid User" }).status(401);
      }
      if (emp_password === result[0]["emp_pwd"]) {
        let emp_id = result[0].emp_id;
        let userid = `${result[0].u_id}_${result[0].emp_id}`;
        pool1.query(
          `select emp_id,emp_name,designation, groupName from ahana_innovation_lab.innovation_role where emp_id="${emp_id}"`,
          (error, result3) => {
            if (error) {
              return res.json({ error: error }).status(500);
            }
            if (result3.length > 0) {
              return res
                .json({
                  result: result3[0],
                  userid: userid,
                  status: "success",
                })
                .status(200);
            } else {
              pool1.query(
                `SELECT 
    ef.emp_id AS emp_id,
    ef.designation AS designation,
    ef.group_name AS groupName,
    ef.reporting_mgr AS group_head_id,
    emp.emp_name AS emp_name,
    gh.emp_name AS group_head_name
FROM hrms.employee_functional AS ef
INNER JOIN master.emp AS emp ON ef.emp_id = emp.emp_id
LEFT JOIN master.emp AS gh ON ef.reporting_mgr = gh.emp_id
WHERE ef.emp_id = "${emp_id}";`,
                (error, result2) => {
                  if (error) {
                    return res.json({ error: error }).status(500);
                  }
                  return res
                    .json({
                      result: result2[0],
                      userid: userid,
                      status: "success",
                    })
                    .status(200);
                }
              );
            }
          }
        );
      } else {
        return res.json({ result: "Invalid User" }).status(500);
      }
    }
  );
};

const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

const uploadFields = upload.fields([
  { name: "upload_path", maxCount: 1 },
]);

// const CreateInnovation = async (req, res) => {
//   try {
//     uploadFields(req, res, async function (err) {
//       if (err) {
//         console.log('Artefacts data upload error', err);
//         return res.status(500).json({ error: 'Artefacts data upload failed.' });
//       }

//         const innovation_data = req.body;
//         const artefactsFile = req.files['artefacts_data'][0];
//         const costingFile = req.files['costingsheet_budget_data'][0];
//         console.log('Type of innovation_data:', typeof innovation_data);
//         console.log('Content of innovation_data:', innovation_data);

//         console.log('Uploaded artefacts file:', artefactsFile);
//         console.log('Uploaded costing file:', costingFile);

//         try {
//           // Assuming innovation_data is an object
//           const result = await pool1.query(
//             `INSERT INTO innovationtask_details(emp_id, emp_name,
//               Describe_idea_technology, idea_caters, customer_target, market_size,
//               Competitors, artefacts_data, shelflife_product,
//               costingsheet_budget_data) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//             [
//               innovation_data.emp_id,
//               innovation_data.emp_name,
//               innovation_data.Describe_idea_technology,
//               innovation_data.idea_caters,
//               innovation_data.customer_target,
//               innovation_data.market_size,
//               innovation_data.Competitors,
//               artefactsFile.originalname,
//               innovation_data.shelflife_product,
//               costingFile.originalname,
//             ]
//           );

//           // Extract only necessary information to send in the response
//           const responseResult = {
//             // Add necessary fields from the result
//           };

//           return res.status(200).json({
//             status: 'Success',
//             data: responseResult,
//             innovation_data: {
//               ...innovation_data,
//               artefacts_data: artefactsFile.originalname,
//               costingsheet_budget_data: costingFile.originalname,
//             },
//           });
//         } catch (error) {
//           console.error('Database error:', error);
//           return res.status(500).json({ error: 'Database error.' });
//         }
//       });
//   } catch (error) {
//     console.error('Error in CreateInnovation:', error);
//     return res.status(500).json({ error: 'Internal server error.' });
//   }
// };

// const CreateInnovation = async (req, res) => {
//   try {
//     uploadFields(req, res, async function (err) {
//       if (err) {
//         console.log("Artefacts data upload error", err);
//         return res.status(500).json({ error: "Artefacts data upload failed." });
//       }

//       const innovation_data = req.body;
//       const upload_path = req.files["upload_path"] ? req.files["upload_path"][0] : null;
//       // const costingFile = req.files["costingsheet_budget_data"] ? req.files["costingsheet_budget_data"][0] : null;

//       try {
//         // Insert innovation data into the database
//         await pool1.query(
//           `INSERT INTO innovationtask_details(emp_id, emp_name, idea_name,
//                         idea_description, market, target_audience, tried_before, reference_links,
//                         upload_path, join_implementation_team,
//                         created_at, groupName) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)`,
//           [
//             innovation_data.emp_id,
//             innovation_data.emp_name,
//             innovation_data.idea_name,
//             innovation_data.idea_description,
//             innovation_data.market,
//             innovation_data.target_audience,
//             innovation_data.tried_before,
//             innovation_data.reference_links,
//             upload_path ? upload_path.originalname : null,
//             innovation_data.join_implementation_team,
//             innovation_data.groupName,
//           ],
//     (error, result) => {
//       if (error) {
//         return res.send(error).status(500);
//         console.log(error);
//       }
//       return res.json({ result }).status(200);
//     }
//         );

//         // Fetch employee details with a callback query
//         pool1.query(
//           `SELECT emp_id, emp_email, emp_name FROM master.emp WHERE emp_id = ?`,
//           [innovation_data.emp_id],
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
//               innovation_data: {
//                 ...innovation_data,
//                 upload_path: upload_path ? upload_path.originalname : null,
//                 // costingsheet_budget_data: costingFile ? costingFile.originalname : null,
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
//     console.error("Error in CreateInnovation:", error);
//     return res.status(500).json({ error: "Internal server error." });
//   }
// };

const CreateInnovation = async (req, res) => {
  try {
    uploadFields(req, res, function (err) {
      if (err) {
        console.log("Artefacts data upload error", err);
        return res.status(500).json({ error: "Artefacts data upload failed." });
      }

      const innovation_data = req.body;
      const upload_path = req.files["upload_path"]
        ? req.files["upload_path"][0]
        : null;

      // Insert innovation data into the database
      const insertQuery = `
        INSERT INTO innovationtask_details(
          emp_id, emp_name, idea_name, idea_description, market, target_audience,
          tried_before, reference_links, upload_path, join_implementation_team, created_by, group_name
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const insertValues = [
        innovation_data.emp_id,
        innovation_data.emp_name,
        innovation_data.idea_name,
        innovation_data.idea_description,
        innovation_data.market,
        innovation_data.target_audience,
        innovation_data.tried_before,
        innovation_data.reference_links || null,
        upload_path ? upload_path.originalname : null,
        innovation_data.join_implementation_team,
        innovation_data.emp_id,
        innovation_data.groupName,
      ];

      pool1.query(insertQuery, insertValues, (error, result) => {
        if (error) {
          console.error("Insert error:", error);
          return res.status(500).json({ error: "Database insert failed." });
        }

        console.log("Insert success, ID:", result.insertId);

        // Now fetch employee details
        pool1.query(
          `SELECT emp_id, emp_email, emp_name FROM master.emp WHERE emp_id = ?`,
          [innovation_data.emp_id],
          (error, results) => {
            if (error) {
              console.error("Database query error:", error.message);
              return res.status(500).json({ error: "Database query failed." });
            }

            if (!results || results.length === 0) {
              console.error("Employee details not found in master emp table.");
              return res
                .status(404)
                .json({ error: "Employee details not found." });
            }

            const emp_email = results[0].emp_email;
            const emp_name = results[0].emp_name;

            // Send email
            innovationsUpdatemail(emp_email, emp_name);

            // Send final response
            return res.status(200).json({
              status: "Success",
              innovation_data: {
                ...innovation_data,
                upload_path: upload_path ? upload_path.originalname : null,
                created_at: new Date().toISOString(),
              },
            });
          }
        );
      });
    });
  } catch (error) {
    console.error("Error in CreateInnovation:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};

const getallEmployess = async (req, res) => {
  await pool.query(
    `select emp_id,emp_name from master.emp where flag="Active"`,
    (error, result) => {
      if (error) {
        return res.send("Unable to connect").status(500);
      }
      return res.json({ result }).status(200);
    }
  );
};

const viewuserInnovation = async (req, res) => {
  const { emp_id } = req.params;

  await pool1.query(
    `SELECT * FROM ahana_innovation_lab.innovationtask_details where emp_id = ? 
    ORDER BY created_at DESC;`,
    [emp_id],
    (error, result) => {
      if (error) {
        return res.send("Unable to connect").status(500);
      }
      return res.json({ result }).status(200);
    }
  );
};

const accpetInnovation = async (req, res) => {
  const { Innovation_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    console.log(Innovation_id);
    const result = await pool1.query(
      `UPDATE innovationtask_details SET status = "Accepted", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW()  WHERE Innovation_id = ?`,
      [A2I_response_id, A2I_response_name, Innovation_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const declinInnovation = async (req, res) => {
  const { Innovation_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE innovationtask_details SET status = "Declined", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE Innovation_id = ?`,
      [A2I_response_id, A2I_response_name, Innovation_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const onholdInnovation = async (req, res) => {
  const { Innovation_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE innovationtask_details SET status = "On Hold", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE Innovation_id = ?`,
      [A2I_response_id, A2I_response_name, Innovation_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
};

const inProgressInnovation = async (req, res) => {
  const { Innovation_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE innovationtask_details SET status = "InProgress", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE Innovation_id = ?`,
      [A2I_response_id, A2I_response_name, Innovation_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
}

const completedInnovation = async (req, res) => {
  const { Innovation_id } = req.params;
  const { A2I_response_id, A2I_response_name } = req.body;
  try {
    const result = await pool1.query(
      `UPDATE innovationtask_details SET status = "Completed", A2I_response_id = ?, A2I_response_name = ?, A2I_update_date = NOW() WHERE Innovation_id = ?`,
      [A2I_response_id, A2I_response_name, Innovation_id]
    );

    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
}

const viewallInnovation = async (req, res) => {
  await pool1.query(
    `SELECT * FROM ahana_innovation_lab.innovationtask_details 
    ORDER BY created_at DESC;`,
    (error, result) => {
      if (error) {
        return res.send("Unable to connect").status(500);
      }
      return res.json({ result }).status(200);
    }
  );
};

const getinnovationCount = (req, res) => {
  pool1.query(
    `SELECT COUNT(*) AS Accepted FROM ahana_innovation_lab.innovationtask_details WHERE status = "Accepted"`,
    (err, acceptedCount) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          error: "Something went wrong while retrieving Accepted count",
        });
      }

      pool1.query(
        `SELECT COUNT(*) AS Declined FROM ahana_innovation_lab.innovationtask_details WHERE STATUS = "Declined"`,
        (err, declinedCount) => {
          if (err) {
            console.error(err);
            return res.status(500).json({
              error: "Something went wrong while retrieving Declined count",
            });
          }

          pool1.query(
            `SELECT COUNT(*) AS Pending FROM ahana_innovation_lab.innovationtask_details WHERE STATUS = "Pending"`,
            (err, pendingCount) => {
              if (err) {
                console.error(err);
                return res.status(500).json({
                  error: "Something went wrong while retrieving Pending count",
                });
              }

              res.status(200).json({
                Accepted: acceptedCount[0].Accepted,
                Declined: declinedCount[0].Declined,
                Pending: pendingCount[0].Pending,
              });
            }
          );
        }
      );
    }
  );
};

const viewApprovedInnovation = async (req, res) => {
  await pool1.query(
    `SELECT Innovation_id,emp_id,emp_name, Describe_idea_technology, idea_caters, customer_target, market_size, groupName, created_at,
    Competitors, artefacts_data, shelflife_product, status, costingsheet_budget_data FROM ahana_innovation_lab.innovationtask_details
    WHERE status = "Accepted" ORDER BY created_at DESC;`,
    (error, result) => {
      if (error) {
        return res.send("Unable to connect").status(500);
      }
      return res.json({ result }).status(200);
    }
  );
};

const viewuserInnovationDatewise = async (req, res) => {
  const { startDate, endDate } = req.params;

  await pool1.query(
    `SELECT Innovation_id, emp_id, emp_name, Describe_idea_technology, idea_caters, customer_target, market_size, created_at, groupName, Competitors, artefacts_data, shelflife_product, status, costingsheet_budget_data
    FROM ahana_innovation_lab.innovationtask_details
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

const userInnovationDatewise = async (req, res) => {
  const { startDate, endDate, emp_id  } = req.params;

  await pool1.query(
    `SELECT Innovation_id,emp_id,emp_name, Describe_idea_technology, idea_caters, customer_target, market_size, 
    Competitors, artefacts_data, shelflife_product, status, created_at, groupName,
    costingsheet_budget_data FROM ahana_innovation_lab.innovationtask_details where emp_id = '${emp_id}' and 
    created_at BETWEEN '${startDate}' AND '${endDate}'`,
    (error, result) => {
      if (error) {
        console.error("Database error:", error);
        return res.status(500).json({ error: "Unable to connect" });
      }
      return res.status(200).json({ result });
    }
  );
};

const approvedInnovationDatewise = async (req, res) => {
  const { startDate, endDate} = req.params;

  await pool1.query(
    `SELECT Innovation_id,emp_id,emp_name, Describe_idea_technology, idea_caters, customer_target, market_size, groupName, created_at,
    Competitors, artefacts_data, shelflife_product, status, costingsheet_budget_data FROM ahana_innovation_lab.innovationtask_details
    WHERE status = "Accepted" and created_at BETWEEN '${startDate}' AND '${endDate}'`,
    (error, result) => {
      if (error) {
        console.error("Database error:", error);
        return res.status(500).json({ error: "Unable to connect" });
      }
      return res.status(200).json({ result });
    }
  );
};

const editInnovation = async (req, res) => {
   try {
    uploadFields(req, res, (err) => {
      if (err) return res.status(500).json({ error: "File upload failed" });

      const updatedInnovation = req.body;

      // If a new file is uploaded
      const newFile = req.files?.upload_path ? req.files.upload_path[0].originalname : null;

      let sql, params;

      if (newFile) {
        // Move old file to previous_upload_path column and save new file in upload_path
        sql = `
          UPDATE ahana_innovation_lab.innovationtask_details
          SET idea_name = ?, idea_description = ?, market = ?, target_audience = ?,
              tried_before = ?, reference_links = ?, previous_upload_path = upload_path, 
              upload_path = ?, join_implementation_team = ?
          WHERE Innovation_id = ?
        `;

        params = [
          updatedInnovation.idea_name,
          updatedInnovation.idea_description,
          updatedInnovation.market,
          updatedInnovation.target_audience,
          updatedInnovation.tried_before,
          updatedInnovation.reference_links,
          newFile, // new file replaces upload_path
          updatedInnovation.join_implementation_team,
          updatedInnovation.Innovation_id
        ];
      } else {
        // No new file uploaded → keep old upload_path as is, don’t overwrite previous_upload_path
        sql = `
          UPDATE ahana_innovation_lab.innovationtask_details
          SET idea_name = ?, idea_description = ?, market = ?, target_audience = ?,
              tried_before = ?, reference_links = ?, join_implementation_team = ?
          WHERE Innovation_id = ?
        `;

        params = [
          updatedInnovation.idea_name,
          updatedInnovation.idea_description,
          updatedInnovation.market,
          updatedInnovation.target_audience,
          updatedInnovation.tried_before,
          updatedInnovation.reference_links,
          updatedInnovation.join_implementation_team,
          updatedInnovation.Innovation_id
        ];
      }

      pool1.query(sql, params, (error, result) => {
        if (error) {
          console.error(error);
          return res.status(500).json({ error: "Error updating innovation" });
        }

        res.json({
          message: "Innovation updated successfully",
          affectedRows: result.affectedRows,
        });
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error updating innovation" });
  }
};

const addInnovationRemark = async (req, res) => {
  try {
    const { reason, Innovation_id } = req.body;

    await pool1.query(
      `UPDATE innovationtask_details SET remarks = ? WHERE Innovation_id = ?`,
      [reason, Innovation_id]
    );
    return res.json({ status: "success" }).status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to connect");
  }
}

const getAllDetails = (req, res) => {
  
  
  // Query 1: Automation - Accepted & In Progress only
  const query1 = `
    SELECT 
      emp_name,
      'Automation' as type,
      COALESCE(process_description, 'No description') as description,
      COALESCE(process_chart_file, 'No documents') as attached_documents,
      status,
      created_at
    FROM automation_requests 
    WHERE status IN ('Accepted', 'In Progress')
  `;
  
  // Query 2: Innovation - Accepted & InProgress only
  const query2 = `
    SELECT 
      emp_name,
      'Innovation' as type,
      COALESCE(idea_description, 'No description') as description,
      COALESCE(upload_path, 'No documents') as attached_documents,
      status,
      created_at
    FROM innovationtask_details 
    WHERE status IN ('Accepted', 'InProgress')
  `;
  
  // Query 3: Enthusiast - Accepted & In Progress only
  const query3 = `
    SELECT 
      emp_name,
      'Enthusiast' as type,
      COALESCE(skills_profile, 'No description') as description,
      COALESCE(certificateFile, 'No documents') as attached_documents,
      status,
      created_at
    FROM ai_enthusiasts 
    WHERE status IN ('Accepted', 'In Progress')
  `;

  // Execute all three queries
  pool1.query(query1, (err1, results1) => {
    if (err1) {
     
      results1 = [];
    } else {
      
    }
    
    pool1.query(query2, (err2, results2) => {
      if (err2) {
        
        results2 = [];
      } else {
        
      }
      
      pool1.query(query3, (err3, results3) => {
        if (err3) {
          
          results3 = [];
        } else {
          
        }
        
        // Combine all results
        const allData = [
          ...(results1 || []),
          ...(results2 || []),
          ...(results3 || [])
        ];
        
        
        
        res.json({
          success: true,
          data: allData,
          counts: {
            automation: (results1 || []).length,
            innovation: (results2 || []).length,
            enthusiast: (results3 || []).length,
            total: allData.length
          },
          message: `Found ${allData.length} records (Automation: ${(results1 || []).length}, Innovation: ${(results2 || []).length}, Enthusiast: ${(results3 || []).length})`
        });
      });
    });
  });
};






module.exports = {
  ahanainnovationLogin,
  CreateInnovation,
  getallEmployess,
  viewuserInnovation,
  accpetInnovation,
  declinInnovation,
  viewallInnovation,
  getinnovationCount,
  viewApprovedInnovation,
  viewuserInnovationDatewise,
  userInnovationDatewise,
  approvedInnovationDatewise,
  onholdInnovation,
  editInnovation,
  inProgressInnovation,
  completedInnovation,
  addInnovationRemark,
  getAllDetails,
  
};
