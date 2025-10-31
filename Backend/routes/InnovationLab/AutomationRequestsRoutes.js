const express = require("express");
const router = express.Router();
const { 
  createAutomationReq,
  viewuserAutomationReq,
  acceptAutomationReq,
  onholdAutomationReq,
  rejectAutomationReq,
  viewallAutomationReq,
  viewuserAutomationReqDatewise,
  userAutomationReqDatewise,
  approvedAutomationReqDatewise, 
  viewApprovedAutomationReq,
  getAutomationReqCount,
  editAutomationReq,
  inProgressAutomationReq,
  completedAutomationReq,
  addAutomationRemark
} = require("../../controllers/AhanaInnovationLab/AutomationRequests");

router.post("/createAutomationReq", createAutomationReq);
router.get("/viewuserAutomationReq/:emp_id", viewuserAutomationReq);
router.put("/acceptAutomationReq/:request_id", acceptAutomationReq);
router.put("/onholdAutomationReq/:request_id", onholdAutomationReq);
router.put("/rejectAutomationReq/:request_id", rejectAutomationReq);
router.put("/inProgressAutomationReq/:request_id", inProgressAutomationReq);
router.put("/completedAutomationReq/:request_id", completedAutomationReq);

router.get("/viewallAutomationReq", viewallAutomationReq);
router.get("/getAutomationReqCount", getAutomationReqCount);
router.get("/viewApprovedAutomationReq", viewApprovedAutomationReq)
router.get("/viewuserAutomationReqDatewise/:startDate/:endDate", viewuserAutomationReqDatewise);
router.get("/userAutomationReqDatewise/:startDate/:endDate/:emp_id", userAutomationReqDatewise);
router.get("/approvedAutomationReqDatewise/:startDate/:endDate", approvedAutomationReqDatewise);
router.post("/editAutomationReq", editAutomationReq);
router.put("/addAutomationRemark", addAutomationRemark);

module.exports = router;
