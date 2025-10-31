const express = require("express");
const router = express.Router();
const { 
  createEnthusiasts,
  viewuserEnthusiasts,
  acceptEnthusiasts,
  rejectEnthusiasts,
  onholdEnthusiasts,
  viewallEnthusiasts,
  viewApprovedEnthusiasts,
  getEnthusiastsCount,
  viewUserEnthusiastsDatewise,
  inReviewEnthusiasts,
  userEnthusiastsDatewise,
  approvedEnthusiastsDatewise,
  editEnthusiast,
  addEnthusiastRemark
} = require("../../controllers/AhanaInnovationLab/AiEnthusiasts");

router.post("/createEnthusiasts", createEnthusiasts);
router.get("/viewuserEnthusiasts/:emp_id", viewuserEnthusiasts);
router.put("/inReviewEnthusiasts/:enthusiasts_id", inReviewEnthusiasts);
router.put("/acceptEnthusiasts/:enthusiasts_id", acceptEnthusiasts);
router.put("/rejectEnthusiasts/:enthusiasts_id", rejectEnthusiasts);
router.put("/onholdEnthusiasts/:enthusiasts_id", onholdEnthusiasts);
router.get("/viewallEnthusiasts", viewallEnthusiasts);
router.get("/getEnthusiastsCount", getEnthusiastsCount);
router.get("/viewApprovedEnthusiasts", viewApprovedEnthusiasts)
router.get("/viewUserEnthusiastsDatewise/:startDate/:endDate", viewUserEnthusiastsDatewise);
router.get("/userEnthusiastsDatewise/:startDate/:endDate/:emp_id", userEnthusiastsDatewise);
router.get("/approvedEnthusiastsDatewise/:startDate/:endDate", approvedEnthusiastsDatewise);
router.post("/editEnthusiast", editEnthusiast);
router.put("/addEnthusiastRemark", addEnthusiastRemark);

module.exports = router;
