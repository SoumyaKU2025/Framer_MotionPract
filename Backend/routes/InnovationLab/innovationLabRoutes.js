const express = require("express");
const router = express.Router();

const {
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
 
} = require("../../controllers/AhanaInnovationLab/Innovationlab");

router.post("/ahanainnovationLogin", ahanainnovationLogin);
router.post("/CreateInnovation", CreateInnovation);

router.put("/accpetInnovation/:Innovation_id", accpetInnovation);
router.put("/declinInnovation/:Innovation_id", declinInnovation);
router.put("/onholdInnovation/:Innovation_id", onholdInnovation);
router.put("/inProgressInnovation/:Innovation_id", inProgressInnovation);
router.put("/completedInnovation/:Innovation_id", completedInnovation);

router.get("/getallEmployess", getallEmployess);
router.get("/viewuserInnovation/:emp_id", viewuserInnovation);
router.get("/viewallInnovation", viewallInnovation);
router.get("/getinnovationCount", getinnovationCount);
router.get("/viewapprovedInnovations", viewApprovedInnovation)
router.get("/viewuserInnovationDatewise/:startDate/:endDate", viewuserInnovationDatewise);
router.get("/userInnovationDatewise/:startDate/:endDate/:emp_id", userInnovationDatewise);
router.get("/approvedInnovationDatewise/:startDate/:endDate", approvedInnovationDatewise)
router.post("/editInnovation", editInnovation);
router.put("/addInnovationRemark", addInnovationRemark);

router.get('/getAllDetails', getAllDetails);


module.exports = router;
