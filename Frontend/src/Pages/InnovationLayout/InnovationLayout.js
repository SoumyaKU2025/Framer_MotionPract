import React, { useState, useEffect } from "react";
import "../InnovationForm/InnovationForm.css";
import { useNavigate } from "react-router-dom";
import { customFetch } from "../../utils/customFetch";
import Swal from "sweetalert2";
import { useGlobalContext } from "../../Context/UserContext";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import { ChevronDown, Power } from "lucide-react";
import InnovationForm from "../../components/Forms/InnovationForm";
import RequestAutomation from "../../components/Forms/RequestAutomation";
import Enthusiasts from "../../components/Forms/Enthusiasts";
import InnovationViewTable from "../../components/Tables/InnovationViewTable";
import AutomationViewTable from "../../components/Tables/AutomationViewTable";
import EnthusiastsViewTable from "../../components/Tables/EnthusiastsViewTable";
// import { toast } from "react-toastify";
import toast from "react-hot-toast";
import MyInnovationTable from "../../components/Tables/MyInnovationTable";
import MyAutomationTable from "../../components/Tables/MyAutomationTable";
import MyEnthusiastTable from "../../components/Tables/MyEnthusiastTable";
import SubmitReqForm from "../../components/Forms/SubmitReqForm";
import Sidebar from "../../components/Sidebar";
import ExportPage from "../../components/exportPage";
import {motion} from "framer-motion"
export default function InnovationLayout() {
  const { user, userLogout, tabSelected, setTabSelected, openMenu, setOpenMenu, menuItems } = useGlobalContext();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const tooltip = <Tooltip id="logout-tooltip">Logout</Tooltip>;

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };


  const navigate = useNavigate();
  function logoutUser() {
    userLogout();
    navigate("/login");
  }

  const vertical = "top";
  const horizontal = "center";

  const [formData, setFormData] = useState({});
  const [innovationAllData, setInnovationAllData] = useState([]);
  const [automationAllData, setAutomationAllData] = useState([]);
  const [enthusiastAllData, setEnthusiastAllData] = useState([]);
  const [userInnovationData, setUserInnovationData] = useState([]);
  const [userAutomationData, setUserAutomationData] = useState([]);
  const [userEnthusiastData, setUserEnthusiastData] = useState([]);
  const [openViewModal, setOpenViewModal] = useState(false)
  const [openReasonModal, setOpenReasonModal] = useState(false);
  const [viewDetails, setViewDetails] = useState({});
  const [isEdit, setIsEdit] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      const file = files[0];
      if (file && /\.(exe|dat|sql)$/i.test(file.name)) {
        setSnackbarMessage("Invalid file type!");
        setSnackbarOpen(true);
        e.target.value = "";
        return;
      }
      setFormData((prev) => ({ ...prev, [name]: file }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const showToast = (message) => {
    toast.success(message, {
      duration: 5000,
      position: "top-center",
    });
  }

  const handleInnovationSubmit = async () => {
    try {
      const submissionData = new FormData();

      submissionData.append("emp_id", user.emp_id);
      submissionData.append("emp_name", user.emp_name);
      submissionData.append("idea_name", formData.idea_name || "");
      submissionData.append("idea_description", formData.idea_description || "");
      submissionData.append("market", formData.market || null);
      submissionData.append("target_audience", formData.target_audience || "");
      submissionData.append("tried_before", formData.tried_before || "");
      submissionData.append("reference_links", formData.reference_links || "");
      submissionData.append("groupName", user.groupName);
      submissionData.append("join_implementation_team", formData.join_implementation_team || "");


      if (formData.upload_path) {
        submissionData.append("upload_path", formData.upload_path, formData.upload_path.name);
      }

      const ideaName = submissionData.get("idea_name")?.trim();
      const targetAudience = submissionData.get("target_audience")?.trim();
      const ideaDesc = submissionData.get("idea_description")?.trim();

      // Regex to check if string is numbers only
      const numbersOnlyRegex = /^[0-9]+$/;

      // Validate required fields
      if (
        !ideaName ||
        !ideaDesc ||
        !targetAudience ||
        ideaName === "" ||
        ideaDesc === "" ||
        targetAudience === "" ||
        !submissionData.get("tried_before") ||
        !submissionData.get("join_implementation_team") ||
        !submissionData.get("upload_path")
      ) {
        setSnackbarMessage("Please fill all the mandatory fields");
        setSnackbarOpen(true);
        return;
      }

      const fieldsToCheck = [
        { label: "Name of Idea", value: ideaName },
        { label: "Description", value: ideaDesc },
        { label: "Target Audience", value: targetAudience },
      ];

      // Common validation for Nil/Null and numbers only
      for (const field of fieldsToCheck) {
        const val = field.value?.toLowerCase();

        if (val === "nil" || val === "null") {
          setSnackbarMessage(`Value cannot be Nil/Null`);
          setSnackbarOpen(true);
          return;
        }
        if (numbersOnlyRegex.test(field.value)) {
          setSnackbarMessage(`Value should not be only numbers`);
          setSnackbarOpen(true);
          return;
        }
      }

      const postData = await customFetch.post("/CreateInnovation", submissionData);

      console.log("Innovation Form Submitted Successfully", postData.data);

      // Optionally use the original file name returned by API
      const originalFileName = postData.data?.innovation_data?.artefacts_data;
      console.log("Original File Name:", originalFileName);

      // setFetchInnovation(postData.data);
      showToast("Submitted Successfully");

      // Reset form fields after successful submission
      setFormData({});
      // window.location.reload();

      setTabSelected("My Innovation");
    } catch (error) {
      console.error("Error in Innovation submission:", error);
      setSnackbarMessage("Error submitting innovation. Please try again.");
      setSnackbarOpen(true);
    }
  };
  const handleUpdateInnovation = async () => {
    try {
      const submissionData = new FormData();
      submissionData.append("Innovation_id", formData.Innovation_id);
      submissionData.append("emp_id", user.emp_id);
      submissionData.append("emp_name", user.emp_name);
      submissionData.append("idea_name", formData.idea_name || "");
      submissionData.append("idea_description", formData.idea_description || "");
      submissionData.append("market", formData.market || "");
      submissionData.append("target_audience", formData.target_audience || "");
      submissionData.append("tried_before", formData.tried_before);
      submissionData.append("reference_links", formData.reference_links || "");
      submissionData.append("groupName", user.groupName);
      submissionData.append("join_implementation_team", formData.join_implementation_team || "");

      // Optional file
      if (formData.upload_path instanceof File) {

        submissionData.append("upload_path", formData.upload_path, formData.upload_path.name);
      }

      const ideaName = submissionData.get("idea_name")?.trim();
      const targetAudience = submissionData.get("target_audience")?.trim();
      const ideaDesc = submissionData.get("idea_description")?.trim();

      // Regex to check if string is numbers only
      const numbersOnlyRegex = /^[0-9]+$/;

      // Validate required fields
      if (
        !ideaName ||
        !ideaDesc ||
        !targetAudience ||
        ideaName === "" ||
        ideaDesc === "" ||
        targetAudience === "" ||
        submissionData.get("tried_before") === null ||
        submissionData.get("join_implementation_team") === null
      ) {
        setSnackbarMessage("Please fill all the mandatory fields");
        setSnackbarOpen(true);
        return;
      }

      const fieldsToCheck = [
        { label: "Name of Idea", value: ideaName },
        { label: "Description", value: ideaDesc },
        { label: "Target Audience", value: targetAudience },
      ];

      // Common validation for Nil/Null and numbers only
      for (const field of fieldsToCheck) {
        const val = field.value?.toLowerCase();

        if (val === "nil" || val === "null") {
          setSnackbarMessage(`Value cannot be Nil/Null`);
          setSnackbarOpen(true);
          return;
        }
        if (numbersOnlyRegex.test(field.value)) {
          setSnackbarMessage(`Value should not be only numbers`);
          setSnackbarOpen(true);
          return;
        }
      }

      const response = await customFetch.post("/editInnovation", submissionData);
      showToast("Updated Successfully");

      setFormData({});
      // window.location.reload();

      setTabSelected("My Innovation");
    } catch (error) {
      console.error(error);
      setSnackbarMessage("Error updating innovation. Please try again.");
      setSnackbarOpen(true);
    }
  };


  const handleAutomationSubmit = async () => {
    try {
      const data = new FormData();

      data.append("emp_id", user.emp_id);
      data.append("emp_name", user.emp_name);
      data.append("process_name", formData.process_name)
      data.append("process_description", formData.process_description || "");
      data.append("request_for", formData.request_for || "");
      data.append("manual_effort_hours", formData.manual_effort_hours || "");
      data.append("manual_expenses", formData.manual_expenses || "");
      data.append("groupName", user.groupName);
      data.append("created_by", user.emp_id);

      if (formData.process_chart_file) {
        data.append("process_chart_file", formData.process_chart_file, formData.process_chart_file.name);
      }

      const processName = data.get("process_name")?.trim();
      const processDesc = data.get("process_description")?.trim();

      if (
        !processName ||
        !processDesc ||
        processName === "" ||
        processDesc === "" ||
        !data.get("request_for") ||
        !data.get("manual_effort_hours") ||
        !data.get("manual_expenses") ||
        !data.get("process_chart_file")) {
        setSnackbarMessage("Please fill all mandatory fields.");
        setSnackbarOpen(true);
        return;
      }

      if (processName.toLowerCase() === "nil" || processName.toLowerCase() === "null" || processDesc.toLowerCase() === "nil" || processDesc.toLowerCase() === "null" ) {
        setSnackbarMessage("Value cannot be Nil/Null");
        setSnackbarOpen(true);
        return;
      }

      // Regex to check if string is numbers only
      const numbersOnlyRegex = /^[0-9]+$/;

      if (numbersOnlyRegex.test(processName) || numbersOnlyRegex.test(processDesc)) {
        setSnackbarMessage("Value should not be only number");
        setSnackbarOpen(true);
        return;
      }

      const postData = await customFetch.post("/createAutomationReq", data);
      console.log("Automation Request Submitted Successfully", postData.data);

      showToast("Submitted Successfully");
      setFormData({});
      // window.location.reload();
      setTabSelected("My Requests");
    } catch (err) {
      console.error("Error in Automation submission:", err);
      setSnackbarMessage("Error submitting automation request. Please try again.");
      setSnackbarOpen(true);
    }
  };
  const handleUpdateAutomation = async () => {
    try {
      const submissionData = new FormData();
      submissionData.append("request_id", formData.request_id);
      submissionData.append("emp_id", user.emp_id);
      submissionData.append("emp_name", user.emp_name);
      submissionData.append("process_name", formData.process_name || "");
      submissionData.append("process_description", formData.process_description || "");
      submissionData.append("request_for", formData.request_for || "");
      submissionData.append("manual_effort_hours", formData.manual_effort_hours || "");
      submissionData.append("manual_expenses", formData.manual_expenses || "");
      submissionData.append("groupName", user.groupName);

      // Optional file

      if (formData.process_chart_file instanceof File) {
        // User selected a new file
        submissionData.append("process_chart_file", formData.process_chart_file, formData.process_chart_file.name);
      }

      // Validation (skip file if optional)
      const processName = submissionData.get("process_name")?.trim();
      const processDesc = submissionData.get("process_description")?.trim();

      if (
        !processName ||
        !processDesc ||
        processName === "" ||
        processDesc === "" ||
        !submissionData.get("request_for") ||
        !submissionData.get("manual_effort_hours") ||
        !submissionData.get("manual_expenses")
      ) {
        setSnackbarMessage("Please fill all the mandatory fields");
        setSnackbarOpen(true);
        return;
      }

      if (processName.toLowerCase() === "nil" || processName.toLowerCase() === "null" || processDesc.toLowerCase() === "nil" || processDesc.toLowerCase() === "null" ) {
        setSnackbarMessage("Value cannot be Nil/Null");
        setSnackbarOpen(true);
        return;
      }

      // Regex to check if string is numbers only
      const numbersOnlyRegex = /^[0-9]+$/;

      if (numbersOnlyRegex.test(processName) || numbersOnlyRegex.test(processDesc)) {
        setSnackbarMessage("Value should not be only number");
        setSnackbarOpen(true);
        return;
      }


      const response = await customFetch.post("/editAutomationReq", submissionData);
      showToast("Updated Successfully");

      setFormData({});
      // window.location.reload();
      setTabSelected("My Requests");
    } catch (error) {
      console.error(error);
      setSnackbarMessage("Error updating Automation Request. Please try again.");
      setSnackbarOpen(true);
    }
  };

  const handleEnthusiastSubmit = async () => {
    try {
      const data = new FormData();

      data.append("emp_id", user.emp_id.trim());
      data.append("emp_name", user.emp_name);
      data.append("skills_profile", formData.skills_profile || "");
      data.append("ai_tools_known", formData.ai_tools_known || "");
      data.append("automation_experience", formData.automation_experience || "");
      data.append("automation_description", formData.automation_description || "");
      data.append("time_available_daily", formData.time_available_daily || "");
      data.append("expertise_level", formData.expertise_level || "");
      data.append("created_by", user.emp_id.trim());
      data.append("groupName", user.groupName);
      data.append("haveCertificate", formData.haveCertificate || "");

      // If file upload is part of this form
      if (formData.certificateFile) {
        data.append("certificateFile", formData.certificateFile, formData.certificateFile.name);
      }

      if (
        !data.get("skills_profile") ||
        !data.get("automation_experience") ||
        data.get("skills_profile").trim() === "" ||
        data.get("ai_tools_known").trim() === "" ||
        (data.get("automation_experience") === "Yes" && !data.get("automation_description")) ||
        !data.get("expertise_level") ||
        !data.get("time_available_daily") ||
        !data.get("ai_tools_known") ||
        !data.get("haveCertificate") ||
        (data.get("haveCertificate") === "Yes" && !data.get("certificateFile"))
      ) {
        setSnackbarMessage("Please fill all mandatory fields.");
        setSnackbarOpen(true);
        return;
      }

      // ✅ Regex validation
      const skillProfile = data.get("skills_profile")?.toString().trim();
      const aiToolsKnown = data.get("ai_tools_known")?.toString().trim();
      const numbersOnlyRegex = /^[0-9]+$/;

      if (
        (skillProfile && numbersOnlyRegex.test(skillProfile)) ||
        (aiToolsKnown && numbersOnlyRegex.test(aiToolsKnown))
      ) {
        setSnackbarMessage("Value should not be only number");
        setSnackbarOpen(true);
        return;
      }

      if (skillProfile.toLowerCase() === "nil" || skillProfile.toLowerCase() === "null" || aiToolsKnown.toLowerCase() === "nil" || aiToolsKnown.toLowerCase() === "null") {
        setSnackbarMessage("Value cannot be Nil/Null");
        setSnackbarOpen(true);
        return;
      }

      // ✅ Submit API
      const postData = await customFetch.post("/createEnthusiasts", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("AI Enthusiast Submitted Successfully", postData.data);
      showToast("Submitted Successfully");
      setFormData({});
      setTabSelected("My Registration");
    } catch (err) {
      console.error("Error in AI Enthusiast submission:", err);
      setSnackbarMessage("Error submitting AI Enthusiast form. Please try again.");
      setSnackbarOpen(true);
    }
  };
  const handleUpdateEnthusiast = async () => {
    try {
      const data = new FormData();

      data.append("enthusiasts_id", formData.enthusiasts_id); // required for update
      data.append("emp_id", user.emp_id.trim());
      data.append("emp_name", user.emp_name);
      data.append("skills_profile", formData.skills_profile || "");
      data.append("ai_tools_known", formData.ai_tools_known || "");
      data.append("automation_experience", formData.automation_experience || "");
      data.append("automation_description", formData.automation_description || "");
      data.append("time_available_daily", formData.time_available_daily || "");
      data.append("expertise_level", formData.expertise_level || "");
      data.append("created_by", user.emp_id.trim());
      data.append("groupName", user.groupName);
      data.append("haveCertificate", formData.haveCertificate || "");

      // If file is updated
      if (formData.certificateFile instanceof File) {
        data.append("certificateFile", formData.certificateFile, formData.certificateFile.name);
      }

      // ✅ Validation
      if (
        !data.get("skills_profile") ||
        !data.get("automation_experience") ||
        data.get("skills_profile").trim() === "" ||
        data.get("ai_tools_known").trim() === "" ||
        (data.get("automation_experience") === "Yes" && !data.get("automation_description")) ||
        !data.get("expertise_level") ||
        !data.get("time_available_daily") ||
        !data.get("ai_tools_known") ||
        !data.get("haveCertificate") ||
        (data.get("haveCertificate") === "Yes" && !data.get("certificateFile"))
      ) {
        setSnackbarMessage("Please fill all mandatory fields.");
        setSnackbarOpen(true);
        return;
      }

      // ✅ Regex validation
      const skillProfile = data.get("skills_profile")?.toString().trim();
      const aiToolsKnown = data.get("ai_tools_known")?.toString().trim();
      const numbersOnlyRegex = /^[0-9]+$/;

      if (
        (skillProfile && numbersOnlyRegex.test(skillProfile)) ||
        (aiToolsKnown && numbersOnlyRegex.test(aiToolsKnown))
      ) {
        setSnackbarMessage("Value should not be only number");
        setSnackbarOpen(true);
        return;
      }

      if (skillProfile.toLowerCase() === "nil" || skillProfile.toLowerCase() === "null" || aiToolsKnown.toLowerCase() === "nil" || aiToolsKnown.toLowerCase() === "null") {
        setSnackbarMessage("Value cannot be Nil/Null");
        setSnackbarOpen(true);
        return;
      }

      // ✅ API call
      const response = await customFetch.post("/editEnthusiast", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Updated Successfully", response.data);
      showToast("Updated Successfully");

      setFormData({});
      setTabSelected("My Registration");
    } catch (error) {
      console.error("Error in updating enthusiast:", error);
      setSnackbarMessage("Error updating AI Enthusiast. Please try again.");
      setSnackbarOpen(true);
    }
  };

  const fetchInnovationData = async () => {
    try {
      const response = await customFetch.get(`/viewallInnovation`);
      // console.log(response.data)
      setInnovationAllData(response.data.result);
    } catch (error) {
      console.error("Error fetching innovation data:", error);
    }
  }

  const fetchAutomationData = async () => {
    try {
      const response = await customFetch.get(`/viewallAutomationReq`);
      // console.log(response.data)
      setAutomationAllData(response.data.result);
    } catch (error) {
      console.error("Error fetching automation data:", error);
    }
  }

  const fetchEthusiastData = async () => {
    try {
      const response = await customFetch.get(`/viewallEnthusiasts`);
      // console.log(response.data)
      setEnthusiastAllData(response.data.result);
    } catch (error) {
      console.error("Error fetching ethusiast data:", error);
    }
  }

  const fetchUserInnovationData = async () => {
    try {
      const response = await customFetch.get(`/viewuserInnovation/${user.emp_id}`);
      console.log(response.data)
      setUserInnovationData(response.data.result);
    } catch (error) {
      console.error("Error fetching user innovation data:", error);
    }
  }
  const fetchUserAutomationData = async () => {
    try {
      const response = await customFetch.get(`/viewuserAutomationReq/${user.emp_id}`);
      console.log(response.data)
      setUserAutomationData(response.data.result);
    } catch (error) {
      console.error("Error fetching user innovation data:", error);
    }
  }
  const fetchUserEnthusiastData = async () => {
    try {
      const response = await customFetch.get(`/viewuserEnthusiasts/${user.emp_id}`);
      console.log(response.data)
      setUserEnthusiastData(response.data.result);
    } catch (error) {
      console.error("Error fetching user innovation data:", error);
    }
  }

  useEffect(() => {
    fetchInnovationData();
    fetchAutomationData();
    fetchEthusiastData();
    fetchUserInnovationData();
    fetchUserAutomationData();
    fetchUserEnthusiastData();
  }, [tabSelected])

  useEffect(() => {
    sessionStorage.setItem("tabSelected", tabSelected);
  }, [tabSelected]);

  useEffect(() => {
    sessionStorage.setItem("openMenu", openMenu || "");
  }, [openMenu]);

  const handleViewDetails = (details) => {
    setOpenViewModal(true);
    setViewDetails(details);
  }

  const handleEdit = (details, menu) => {
    setFormData(details);
    setTabSelected(menu);
    setIsEdit(true)
  }

  useEffect(() => {
  const parentWithSelectedChild = menuItems.find(
    (item) => item.sub && item.sub.includes(tabSelected)
  );

  if (parentWithSelectedChild) {
    setOpenMenu(parentWithSelectedChild.title);
  } else {
    setOpenMenu(null);
  }
}, [tabSelected]);


  return (
    <div className={`min-h-screen bg-[#F3F4F6] ${openViewModal && "h-screen overflow-hidden"}`}>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical, horizontal }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          onClose={handleSnackbarClose}
          severity="error" // You can customize the severity based on your needs
        >
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>

      <header className="w-full fixed z-10 flex justify-between items-center bg-white py-2 px-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[5px] after:w-full after:bg-[linear-gradient(to_right,#EE1D23,#F0B41A,#8BD071,#2CDBC6,#856CFE)]">
        <img src="./img/logo.png" className="w-24" alt="" />
        <div className="flex items-center gap-3">
          <div className="text-end">
            <div className="font-semibold text-neutral-600">{user.emp_name}</div>
            <span className="text-muted text-sm">{user.emp_id}</span>
          </div>
          {/* <UserCircle color="#856BFF"  /> */}
          <Power color="#856BFF" size={20} onClick={() => logoutUser()} />
        </div>
      </header>

      <div className="flex w-full h-full gap-2">
        <div className="w-56">
          <Sidebar setIsEdit={setIsEdit} setFormData={setFormData} />
        </div>


        <div className="flex-1 h-full p-3 flex flex-col gap-4 mt-16">
          {(tabSelected === "Add Innovation" || tabSelected === "Add Automation" || tabSelected === "Register AI Enthusiast" || tabSelected === "Create Type") && (
               
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0px 10px 30px rgba(117, 101, 181, 0.2)",
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white w-full h-fit flex items-center justify-between p-4 rounded-lg shadow-md cursor-pointer"
    >
      {/* Left Section */}
      <div className="w-[80%] flex flex-col gap-2 relative">
        
        {/* Heading with stars */}
        <div className="relative z-0">
          <motion.img
            src="./img/star1.png"
            className="w-10 absolute -top-6 -left-6"
            alt=""
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: [0, 15, -10, 0] }}
            transition={{ delay: 0.4, duration: 1 }}
            whileHover={{ rotate: [0, 10, -10, 0], transition: { repeat: Infinity, duration: 2 } }}
          />

          <motion.h3
            className="text-[#7565B5] text-[23px] leading-relaxed font-semibold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            "A2I – A collaborative platform driving innovation and accelerating AI-powered automation."
          </motion.h3>

          <motion.img
            src="./img/star2.png"
            className="w-9 absolute bottom-3 right-32"
            alt=""
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: [0, -10, 10, 0] }}
            transition={{ delay: 0.6, duration: 1 }}
            whileHover={{ rotate: [0, -8, 8, 0], transition: { repeat: Infinity, duration: 3 } }}
          />
        </div>

        {/* Paragraph section */}
        <motion.div
          className="relative z-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p className="text-neutral-400 text-[14.5px] leading-[28px] w-[87%]">
            A2I brings people, ideas, and technology together on one platform. It empowers teams to share innovative concepts, collaborate seamlessly, and transform ideas into impactful solutions through AI-powered automation.
          </p>

          <motion.img
            src="./img/star3.png"
            className="absolute w-40 bottom-4 -right-4"
            alt=""
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: [0, 5, -5, 0] }}
            transition={{ delay: 1.0, duration: 1.2 }}
            whileHover={{ rotate: [0, 6, -6, 0], transition: { repeat: Infinity, duration: 2.5 } }}
          />
        </motion.div>
      </div>

      {/* Right image */}
      <motion.div
        className="w-[25%]"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <img src="./img/InnoAI.png" className="w-56" alt="" />
      </motion.div>
    </motion.div>
          )}

          <main className="flex-1 w-[170vh] overflow-hidden bg-white shadow-md rounded-lg p-4">
            {tabSelected === "Add Innovation" && <InnovationForm isEdit={isEdit} formData={formData} handleInputChange={handleInputChange} handleInnovationSubmit={handleInnovationSubmit} handleUpdateInnovation={handleUpdateInnovation} />}
            {tabSelected === "View Innovation" && <InnovationViewTable handleEdit={handleEdit} innovationAllData={innovationAllData} userInnovationData={userInnovationData} role={user.designation} empId={user.emp_id} onViewInnovation={handleViewDetails} openViewModal={openViewModal} setOpenViewModal={setOpenViewModal} openReasonModal={openReasonModal} setOpenReasonModal={setOpenReasonModal} viewDetails={viewDetails} setViewDetails={setViewDetails} />}
            {tabSelected === "My Innovation" && <MyInnovationTable handleEdit={handleEdit} innovationAllData={innovationAllData} userInnovationData={userInnovationData} role={user.designation} empId={user.emp_id} onViewInnovation={handleViewDetails} openViewModal={openViewModal} setOpenViewModal={setOpenViewModal} viewDetails={viewDetails} setViewDetails={setViewDetails} />}
            {tabSelected === "Add Automation" && <RequestAutomation isEdit={isEdit} formData={formData} handleInputChange={handleInputChange} handleAutomationSubmit={handleAutomationSubmit} handleUpdateAutomation={handleUpdateAutomation} />}
            {tabSelected === "View Automation" && <AutomationViewTable handleEdit={handleEdit} automationAllData={automationAllData} userAutomationData={userAutomationData} role={user.designation} empId={user.emp_id} onViewAutomation={handleViewDetails} openViewModal={openViewModal} setOpenViewModal={setOpenViewModal} openReasonModal={openReasonModal} setOpenReasonModal={setOpenReasonModal} viewDetails={viewDetails} setViewDetails={setViewDetails} />}
            {tabSelected === "My Requests" && <MyAutomationTable handleEdit={handleEdit} automationAllData={automationAllData} userAutomationData={userAutomationData} role={user.designation} empId={user.emp_id} onViewAutomation={handleViewDetails} openViewModal={openViewModal} setOpenViewModal={setOpenViewModal} viewDetails={viewDetails} setViewDetails={setViewDetails} />}
            {tabSelected === "Register AI Enthusiast" && <Enthusiasts isEdit={isEdit} formData={formData} handleInputChange={handleInputChange} handleEnthusiastSubmit={handleEnthusiastSubmit} handleUpdateEnthusiast={handleUpdateEnthusiast} />}
            {tabSelected === "AI Enthusiast Directory" && <EnthusiastsViewTable handleEdit={handleEdit} ethusiastAllData={enthusiastAllData} userEnthusiastData={userEnthusiastData} role={user.designation} empId={user.emp_id} onViewEnthusiast={handleViewDetails} openViewModal={openViewModal} setOpenViewModal={setOpenViewModal} openReasonModal={openReasonModal} setOpenReasonModal={setOpenReasonModal} viewDetails={viewDetails} setViewDetails={setViewDetails} />}
            {tabSelected === "My Registration" && <MyEnthusiastTable handleEdit={handleEdit} ethusiastAllData={enthusiastAllData} userEnthusiastData={userEnthusiastData} role={user.designation} empId={user.emp_id} onViewEnthusiast={handleViewDetails} openViewModal={openViewModal} setOpenViewModal={setOpenViewModal} viewDetails={viewDetails} setViewDetails={setViewDetails} />}
            {tabSelected === "Create Type" && <SubmitReqForm />}
            {tabSelected === "All Content Export" && <ExportPage />}
          </main>

        </div>
      </div>

    </div>
  );
}
