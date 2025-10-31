import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Navbar,
  FormControl,
} from "react-bootstrap";
import ahanabackground from "../../images/10in.png";
import "../InnovationForm/InnovationForm.css";
import ahanalogo from "../../images/ahanaLogo04.png";
import backgroundImg from "../../images/innovations.png";
import { useNavigate } from "react-router-dom";
import { customFetch } from "../../utils/customFetch";
import Topbar from "../../Topbar";
import Swal from "sweetalert2";
import { useGlobalContext } from "../../Context/UserContext";
import NavDropdown from "react-bootstrap/NavDropdown";
import { toast } from "react-toastify";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { TbLogout2 } from "react-icons/tb";
import { showErrorMessage } from "../../utils/alert";
import { IoPowerSharp } from "react-icons/io5";
import { CiFilter } from "react-icons/ci";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { ImSearch } from "react-icons/im";
import { TfiSearch } from "react-icons/tfi";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

export default function InnovationFormNew() {
  const { user, userLogout } = useGlobalContext();
  const [description, setDescription] = useState([]);
  const [ideaCategory, setideaCategory] = useState([]);
  const [custortargetaudience, setcustortargetaudience] = useState([]);
  const [marketsize, setMarketsize] = useState([]);
  const [compitators, setCompitators] = useState([]);
  const [shelflifeproduct, setshelflifeproduct] = useState([]);
  const [selectArtfantsfile, setArtFantsfile] = useState(null);
  const [chosenFileName, setChosenFileName] = useState("");
  const [selectCostinnovationfile, setSelectCostinnovationfile] = useState("");
  const [getTableData, setGetTableData] = useState([]);
  const [getEmployeesData, setGetEmployeesData] = useState([]);
  const [getInnovationCount, setGetInnovationCount] = useState("");
  const [getAprovedInnovation, setGetAprovedInnovation] = useState([]);
  const [artefactsFile, setArtefactsFile] = useState(null);
  const [costingdataFile, setcostingdataFile] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filterdate, setFilterDate] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const tooltip = <Tooltip id="logout-tooltip">Logout</Tooltip>;

  const empId = user.emp_id;
  const employee_Name = user.emp_name;

  const handleDescription = (event) => {
    const { value } = event.target;
    setDescription(value);
  };

  const handleidecategory = (event) => {
    const { value } = event.target;
    setideaCategory(value);
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  const handletargetaudience = (event) => {
    const { value } = event.target;
    setcustortargetaudience(value);
  };

  const handleMarketSize = (event) => {
    const { value } = event.target;
    setMarketsize(value);
  };

  const handleCompitators = (event) => {
    const { value } = event.target;
    setCompitators(value);
  };

  const handleshelflifeproduct = (event) => {
    const { value } = event.target;
    setshelflifeproduct(value);
  };

  // Function to handle file selection for Artefacts
  const handleFileArtefacts = (event) => {
    const file = event.target.files[0];
    setArtefactsFile(file);
  };
  // Function to handle file selection for Costing Innovation
  const handleFileCostingInnovation = (event) => {
    const file = event.target.files[0];
    setcostingdataFile(file);
  };

  const showPopup = () => {
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Your Innovation Submitted Successfully",
      showConfirmButton: false,
      timer: 1500,
    });
  };

  const [section, setSection] = useState("Form");
  const [fetchInnovation, setFetchInnovation] = useState([]);

  const switchToFormSection = () => {
    setSection("Form");
  };

  const switchToViewSection = () => {
    setSection("View");
  };

  const switchToDashboardSection = () => {
    setSection("Dashboard");
  };

  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("emp_id", user.emp_id);
      formData.append("emp_name", user.emp_name);
      formData.append("Describe_idea_technology", description);
      formData.append("idea_caters", ideaCategory);
      formData.append("customer_target", custortargetaudience);
      formData.append("market_size", marketsize);
      formData.append("Competitors", compitators);
      formData.append("shelflife_product", shelflifeproduct);

      // Append costingdataFile if selected
      if (costingdataFile) {
        formData.append(
          "costingsheet_budget_data",
          costingdataFile,
          costingdataFile.name
        );
      }

      formData.append("groupName", user.groupName);

      // Append artefactsFile if selected
      if (artefactsFile) {
        formData.append("artefacts_data", artefactsFile, artefactsFile.name);
      }

      console.log("formdata", formData);

      if (
        !formData.get("Describe_idea_technology") ||
        !formData.get("idea_caters") ||
        !formData.get("customer_target") ||
        !formData.get("artefacts_data")
      ) {
        setSnackbarMessage("Please fill all the mandatory fields");
        setSnackbarOpen(true);
      } else {
        let postData = await customFetch.post("/CreateInnovation", formData);

        console.log("Innovation Form Submitted Successfully", postData.data);

        // Access the original file name from the API response
        const originalFileName = postData.data.innovation_data.artefacts_data;
        console.log("Original File Name:", originalFileName);

        setFetchInnovation(postData.data);
        showPopup();
        setDescription("");
        setArtFantsfile(null);
        setMarketsize("");
        setCompitators("");
        setSelectCostinnovationfile(null);
        setideaCategory("");
        setshelflifeproduct("");
        setcustortargetaudience("");
        console.log("FetchedData", fetchInnovation);
        window.location.reload();
      }
    } catch (error) {
      console.error("Error in handleSubmit:", error);
      // Handle errors here, show a message or log it as needed
      // Example: toast.error("Error submitting the form");
    }
  };

  const [selectRow, setSelectRow] = useState([]);
  const [selectRowInnovation, setSelectRowInnovation] = useState([]);

  const selectedRowFun = (item, index) => {
    let list = { ...item, index: index };
    setSelectRow(list);
  };

  const handleViewInnovationBut = (rowData) => {
    console.log("hello", rowData);
    navigate("/innovationReview", { state: { rowData } });
  };

  const selectedRowFunInnovation = (item, index) => {
    let list = { ...item, index: index };
    setSelectRowInnovation(list);
  };

  function logoutUser() {
    userLogout();
    navigate("/login");
  }

  const handleGetData = async () => {
    try {
      const response = await customFetch.get(`/viewuserInnovation/${empId}`);
      setGetTableData(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleGetEmployeesData = async () => {
    try {
      const response = await customFetch.get("/viewallInnovation");
      setGetEmployeesData(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleInnovationCount = async () => {
    try {
      const response = await customFetch.get("/getinnovationCount");
      setGetInnovationCount(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleInnovationAproved = async () => {
    try {
      const response = await customFetch.get("/viewapprovedInnovations");
      setGetAprovedInnovation(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    handleGetData();
    handleGetEmployeesData();
    handleInnovationCount();
    handleInnovationAproved();
  }, [empId]);

  const handleInnovationView = () => {
    if (selectRow.length === 0) {
      toast.error("please select row");
    } else {
      navigate("/innovationReview", { state: { selectRow } });
    }
  };

  const formatDate = (dateString) => {
    const dateObject = new Date(dateString);
    return dateObject.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const handleSearchChange = (event) => {
    const inputValue = event.target.value;
    setSearchTerm(inputValue);

    // Filter by search term
    let filteredBySearch;
    if (user && user.designation === "Admin") {
      filteredBySearch = inputValue
        ? getEmployeesData.result.filter(
            (rv) =>
              rv.emp_name?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.groupName?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.status?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.created_at?.toLowerCase().includes(inputValue.toLowerCase())
          )
        : getEmployeesData.result;
    } else if (user && user.designation === "Super Admin") {
      filteredBySearch = inputValue
        ? getAprovedInnovation.result.filter(
            (rv) =>
              rv.emp_name?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.groupName?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.status?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.created_at?.toLowerCase().includes(inputValue.toLowerCase())
          )
        : getAprovedInnovation.result;
    } else {
      filteredBySearch = inputValue
        ? getTableData.result.filter(
            (rv) =>
              rv.emp_name?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.groupName?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.status?.toLowerCase().includes(inputValue.toLowerCase()) ||
              rv.created_at?.toLowerCase().includes(inputValue.toLowerCase())
          )
        : getTableData.result;
    }

    // Filter by date
    const filteredByDate =
      startDate && endDate
        ? filteredBySearch.filter((item) => {
            console.log("Item Date:", new Date(item.created_at));
            console.log("Start Date:", new Date(startDate));
            console.log("End Date:", new Date(endDate));
            return (
              new Date(item.created_at) >= new Date(startDate) &&
              new Date(item.created_at) <=
                new Date(new Date(endDate).setHours(23, 59, 59, 999))
            );
          })
        : filteredBySearch;

    console.log("Filtered Data:", filteredByDate);
    setFilteredData(filteredByDate);
  };

  const mapGetEmployeesData = searchTerm
    ? filteredData
    : getEmployeesData.result;
  const mapGetAprovedInnovation = searchTerm
    ? filteredData
    : getAprovedInnovation.result;
  const mapGetTableData = searchTerm ? filteredData : getTableData.result;

  const handleStartDateChange = (event) => {
    console.log("Hello usr start date");
    setStartDate(event.target.value);
  };

  const handleEndDateChange = (event) => {
    console.log("Hello usr end date");
    setEndDate(event.target.value);
  };

  const handleFilterClick = async () => {
    if (user && user.designation === "Admin") {
      console.log("hello admin");
      try {
        const response = await customFetch.get(
          `/viewuserInnovationDatewise/${startDate}/${endDate}`
        );
        // setFilterDate(response.data);
        setGetEmployeesData(response.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    } else if (user && user.designation === "Super Admin") {
      console.log("hello super admin");
      try {
        const response = await customFetch.get(
          `/approvedInnovationDatewise/${startDate}/${endDate}`
        );
        // setFilterDate(response.data);
        setGetAprovedInnovation(response.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    } else {
      console.log("Hello user");
      try {
        const response = await customFetch.get(
          `/userInnovationDatewise/${startDate}/${endDate}/${empId}`
        );
        // setFilterDate(response.data);
        setGetTableData(response.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    }
  };

  const vertical = "top";
  const horizontal = "center";

  // useEffect(() => {
  //   if (getEmployeesData.result) {
  //     const filtered = getEmployeesData.result.filter((item) => {
  //       const startDateMatch = !startDate || item.created_at >= startDate;
  //       const endDateMatch = !endDate || item.created_at <= endDate;
  //       return startDateMatch && endDateMatch;
  //     });

  //     setFilteredData(filtered);
  //   }
  //   // Reset filterActive after filtering
  //   setFilterActive(false);
  // }, [getEmployeesData.result, startDate, endDate, filterActive]);

  console.log("table data", getTableData);
  console.log("user", user);
  console.log("all Innovations", getEmployeesData);
  console.log("Aproved count", getInnovationCount);
  console.log("Aproved List", getAprovedInnovation);
  console.log("filter dta", filteredData);
  console.log("date", startDate, "and", endDate);
  console.log("filtrr", filterdate);

  return (
    <div>
      {employee_Name ? (
        <div>
          {" "}
          <Container fluid>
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
            <Row>
              <Col xs={3} className="p-0 justify-content-center">
                <div>
                  <img
                    className="mt-3"
                    src={ahanalogo}
                    alt="Lower Image"
                    style={{ width: "50%", height: "5%", marginLeft: 75 }}
                  />
                </div>

                <div className="mt-3">
                  <button
                    onClick={switchToFormSection}
                    style={{
                      width: "100%",
                      backgroundColor:
                        section === "Form" ? "white" : "transparent",
                      color: section === "Form" ? "black" : "white",
                    }}
                  >
                    Add Innovation
                  </button>
                  <button
                    onClick={switchToViewSection}
                    className=""
                    style={{
                      width: "100%",
                      backgroundColor:
                        section === "View" ? "white" : "transparent",
                      color: section === "View" ? "black" : "white",
                    }}
                  >
                    View Innovations
                  </button>
                  {user && user.designation === "Super Admin" && (
                    <button
                      onClick={switchToDashboardSection}
                      className="mb-2"
                      style={{
                        width: "100%",
                        backgroundColor:
                          section === "Dashboard" ? "white" : "transparent",
                        color: section === "Dashboard" ? "black" : "white",
                      }}
                    >
                      Dashboard
                    </button>
                  )}
                </div>
              </Col>
              <Col xs={9} className="p-4 bg-light">
                {section === "Form" && (
                  <>
                    <div className="d-flex justify-content-end align-items-center ">
                      <Navbar className="justify-content-end">
                        <Container>
                          <Navbar.Text className="">
                            Welcome, {user.emp_name}{" "}
                            <span className="logout fs-5">
                              <IoPowerSharp onClick={() => logoutUser()} />
                            </span>
                          </Navbar.Text>
                        </Container>
                      </Navbar>
                    </div>
                    <h2 className="heading animation a1">Application form</h2>
                    <Form>
                      <div className="mx-3">
                        <div>
                          <label className="sideheadings">
                            Describe your idea or concept and technology in 250
                            Words <span style={{ color: "red" }}>*</span>
                          </label>
                        </div>
                        <div>
                          <textarea
                            rows={4}
                            maxLength={250}
                            type="text"
                            className="field animation a6 w-75"
                            as="textarea"
                            style={{
                              fontSize: "14px",
                              padding: 10,
                              height: "70px",
                            }}
                            value={description}
                            onChange={handleDescription}
                            placeholder="ex:Describe your idea Or concept"
                          ></textarea>
                        </div>
                      </div>

                      <div className="mx-3">
                        <div>
                          <label className="sideheadings">
                            Which market this idea caters to?{" "}
                            <span style={{ color: "red" }}>*</span>
                          </label>
                        </div>
                        <div>
                          <input
                            type="text"
                            id="marketidea"
                            className="field animation a3 mb-2 w-75 p-1"
                            value={ideaCategory}
                            placeholder="ex: IT"
                            onChange={handleidecategory}
                          />
                        </div>
                      </div>

                      <div className="mx-3">
                        <div>
                          <label className="sideheadings">
                            Who are the customers or target audience?{" "}
                            <span style={{ color: "red" }}>*</span>
                          </label>
                        </div>
                        <div>
                          <input
                            type="text"
                            id="custaud"
                            className="field animation a3 mb-2 w-75 p-1"
                            value={custortargetaudience}
                            onChange={handletargetaudience}
                            placeholder="ex: IT people"
                          />
                        </div>
                      </div>

                      <div className="mx-3">
                        <div>
                          <label className="sideheadings">
                            What is the market size?
                          </label>
                        </div>
                        <div>
                          <input
                            type="number"
                            id="marketsize"
                            className="field animation a3 mb-2 w-75 p-1"
                            value={marketsize}
                            onChange={handleMarketSize}
                            min="0"
                            placeholder="ex: 10"
                          />
                        </div>
                      </div>

                      <div className="mx-3">
                        <div>
                          <label className="sideheadings">
                            Are there any competitors in the market and what is
                            their market capture in total and who is the biggest
                            competitor?{" "}
                          </label>
                        </div>
                        <div>
                          <input
                            type="text"
                            id="compitator"
                            className="field animation a3 mb-2 w-75 p-1"
                            value={compitators}
                            onChange={handleCompitators}
                            placeholder="ex: IT companies"
                          />
                        </div>
                      </div>

                      <div className="mx-3">
                        <div>
                          <label className="sideheadings">
                            Upload Supporting Documents
                            <span style={{ color: "red" }}>*</span>
                          </label>
                        </div>
                        <div>
                          <Form.Control
                            type="file"
                            id="file"
                            className="field animation a3 mb-2 w-75 "
                            onChange={handleFileArtefacts}
                            size="sm"
                          />
                        </div>
                      </div>

                      <div className="mx-3">
                        <div>
                          <label className="sideheadings">
                            What is the shelflife of the product?
                          </label>
                        </div>
                        <div>
                          <input
                            className="field animation a3 mb-2  w-75 p-1"
                            type="number"
                            id="product"
                            value={shelflifeproduct}
                            min="0"
                            onChange={handleshelflifeproduct}
                            placeholder="ex: 2 years"
                          />
                        </div>
                      </div>

                      <div className="mx-3">
                        <div>
                          <label className="sideheadings">
                            Upload costing sheet including resource requirements
                            <span className="link mx-2"></span>
                          </label>
                        </div>
                        <div>
                          <Form.Control
                            type="file"
                            size="sm"
                            id="file"
                            className="field animation a3 mb-2 w-75 p-1"
                            onChange={handleFileCostingInnovation}
                          />
                        </div>
                      </div>

                      <div className="d-flex justify-content-center align-items-center">
                        <button
                          type="button"
                          onClick={handleSubmit}
                          className="button-17 mb-3 mt-3"
                        >
                          SUBMIT
                        </button>
                      </div>
                    </Form>
                  </>
                )}

                {section === "View" && (
                  <Col
                    xs={12}
                    className="ms-4 bg-light"
                    style={{ height: "100%", minHeight: "545px" }}
                  >
                    <div className="d-flex justify-content-end align-items-center mx-3">
                      <Navbar className="justify-content-end">
                        <Container>
                          <Navbar.Text>
                            Welcome, {user.emp_name}{" "}
                            <span className="logout fs-5">
                              <IoPowerSharp onClick={() => logoutUser()} />
                            </span>
                          </Navbar.Text>
                        </Container>
                      </Navbar>
                    </div>

                    <div>
                      {user && user.designation === "Admin" ? (
                        <Col
                          xs={12}
                          className="bg-light"
                          style={{ height: "800px" }}
                        >
                          <h3 className=" ms-6 mb-4 heading">
                            Review Innovation List
                          </h3>

                          <div className="d-flex w-100 mb-3">
                            <FormControl
                              className="w-25"
                              placeholder="empName, grpName, status"
                              aria-label="Search"
                              aria-describedby="basic-addon2"
                              value={searchTerm}
                              onChange={handleSearchChange}
                            />
                            <TfiSearch
                              style={{
                                marginLeft: "10px",
                                marginTop: "14px",
                                cursor: "pointer",
                              }}
                            />

                            <div className="d-flex justify-content-center align-items-center p-0 ms-4">
                              <label className="col-md-2 ms-5 mt-2">
                                Start Date
                              </label>
                              <input
                                className="col-md-3"
                                type="date"
                                value={startDate}
                                onChange={handleStartDateChange}
                              />

                              <label className="col-md-2 ms-3 mx-2 mt-2">
                                End Date
                              </label>
                              <input
                                className="col-md-3"
                                type="date"
                                value={endDate}
                                onChange={handleEndDateChange}
                              />

                              <button
                                className="d-flex ms-2"
                                onClick={handleFilterClick}
                              >
                                Filter{" "}
                                <span>
                                  <CiFilter />
                                </span>
                              </button>
                            </div>
                          </div>

                          <div className="mb-3">
                            <TableContainer
                              component={Paper}
                              style={{
                                width: "890px",
                                height: "400px",
                                textAlign: "center",
                              }}
                            >
                              <Table>
                                <TableHead
                                  style={{
                                    backgroundColor: "gray",
                                    color: "white",
                                    position: "sticky",
                                    top: 0,
                                  }}
                                >
                                  <TableRow style={{ whiteSpace: "nowrap" }}>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        padding: 5,
                                        textAlign: "left",
                                      }}
                                    >
                                      Idea Description
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        padding: 5,
                                        textAlign: "center",
                                      }}
                                    >
                                      Employee Name
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Group Name
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Date
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Status
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      {/* View Innovation */}
                                    </TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {mapGetEmployeesData?.map((item, key) => (
                                    <TableRow
                                      key={key}
                                      onClick={() => selectedRowFun(item, key)}
                                      className={
                                        key === selectRow?.index
                                          ? "selectedRowStyle"
                                          : ""
                                      }
                                      style={{
                                        // whiteSpace: "nowrap",
                                        backgroundColor:
                                          key === selectRow?.index
                                            ? "#77ACF1"
                                            : "",
                                      }}
                                    >
                                      <TableCell
                                        style={{
                                          textAlign: "left",
                                        }}
                                      >
                                        {item.Describe_idea_technology}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {item.emp_name}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {item.groupName}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {/* {item.created_at} */}
                                        {formatDate(item.created_at)}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                          color:
                                            item.status === "Accepted"
                                              ? "green"
                                              : item.status === "Declined"
                                              ? "red"
                                              : "orange",
                                        }}
                                      >
                                        {item.status}
                                      </TableCell>
                                      <TableCell>
                                        <button
                                          onClick={() =>
                                            handleViewInnovationBut(item)
                                          }
                                        >
                                          View
                                        </button>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </div>
                        </Col>
                      ) : user && user.designation === "Super Admin" ? (
                        <Col
                          xs={12}
                          className="bg-light"
                          style={{ height: "800px" }}
                        >
                          <h3 className=" ms-6 mb-4 heading">
                            Review Innovation List
                          </h3>

                          <div className="d-flex w-100 mb-3">
                            <FormControl
                              className="w-25"
                              placeholder="empName, grpName, status"
                              aria-label="Search"
                              aria-describedby="basic-addon2"
                              value={searchTerm}
                              onChange={handleSearchChange}
                            />
                            <TfiSearch
                              style={{
                                marginLeft: "10px",
                                marginTop: "14px",
                                cursor: "pointer",
                              }}
                            />

                            <div className="d-flex justify-content-center align-items-center p-0 ms-4">
                              <label className="col-md-2 ms-5 mt-2">
                                Start Date
                              </label>
                              <input
                                className="col-md-3"
                                type="date"
                                onChange={handleStartDateChange}
                              />

                              <label className="col-md-2 ms-3 mx-2 mt-2">
                                End Date
                              </label>
                              <input
                                className="col-md-3"
                                type="date"
                                onChange={handleEndDateChange}
                              />

                              <button
                                className="d-flex ms-2"
                                onClick={handleFilterClick}
                              >
                                Filter{" "}
                                <span>
                                  <CiFilter />
                                </span>
                              </button>
                            </div>
                          </div>

                          <div className="mb-3">
                            <TableContainer
                              component={Paper}
                              style={{
                                width: "890px",
                                height: "400px",
                                textAlign: "center",
                              }}
                            >
                              <Table>
                                <TableHead
                                  style={{
                                    backgroundColor: "gray",
                                    color: "white",
                                    position: "sticky",
                                    top: 0,
                                  }}
                                >
                                  <TableRow style={{ whiteSpace: "nowrap" }}>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        padding: 5,
                                        textAlign: "left",
                                      }}
                                    >
                                      Idea Description
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        padding: 5,
                                        textAlign: "center",
                                      }}
                                    >
                                      Employee Name
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Group Name
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Date
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Status
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      {/* View Innovation */}
                                    </TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {mapGetAprovedInnovation?.map((item, key) => (
                                    <TableRow
                                      key={key}
                                      onClick={() => selectedRowFun(item, key)}
                                      className={
                                        key === selectRow?.index
                                          ? "selectedRowStyle"
                                          : ""
                                      }
                                      style={{
                                        backgroundColor:
                                          key === selectRow?.index
                                            ? "#77ACF1"
                                            : "",
                                      }}
                                    >
                                      <TableCell
                                        style={{
                                          textAlign: "left",
                                        }}
                                      >
                                        {item.Describe_idea_technology}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {item.emp_name}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {item.groupName}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {formatDate(item.created_at)}
                                      </TableCell>

                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                          color:
                                            item.status === "Accepted"
                                              ? "green"
                                              : item.status === "Declined"
                                              ? "red"
                                              : "orange",
                                        }}
                                      >
                                        {item.status}
                                      </TableCell>

                                      <TableCell>
                                        <button
                                          onClick={() =>
                                            handleViewInnovationBut(item)
                                          }
                                        >
                                          View
                                        </button>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </div>
                        </Col>
                      ) : (
                        <Col
                          xs={12}
                          className="bg-light"
                          style={{ height: "800px" }}
                        >
                          <h3 className=" ms-6 mb-4 heading">
                            Innovation List
                          </h3>

                          <div className="d-flex w-100 mb-3">
                            <FormControl
                              className="w-25"
                              placeholder="empName, grpName, status"
                              aria-label="Search"
                              aria-describedby="basic-addon2"
                              value={searchTerm}
                              onChange={handleSearchChange}
                            />
                            <TfiSearch
                              style={{
                                marginLeft: "10px",
                                marginTop: "14px",
                                cursor: "pointer",
                              }}
                            />

                            <div className="d-flex justify-content-center align-items-center p-0 ms-4">
                              <label className="col-md-2 ms-4 mt-2">
                                Start Date
                              </label>
                              <input
                                className="col-md-3"
                                type="date"
                                onChange={handleStartDateChange}
                              />

                              <label className="col-md-2 ms-3 mx-2 mt-2">
                                End Date
                              </label>
                              <input
                                className="col-md-3"
                                type="date"
                                onChange={handleEndDateChange}
                              />

                              <button
                                className="d-flex ms-2"
                                onClick={handleFilterClick}
                              >
                                Filter{" "}
                                <span>
                                  <CiFilter />
                                </span>
                              </button>
                            </div>
                          </div>

                          <div className="mb-3">
                            <TableContainer
                              component={Paper}
                              style={{
                                width: "850px",
                                height: "400px",
                                textAlign: "center",
                              }}
                            >
                              <Table>
                                <TableHead
                                  style={{
                                    backgroundColor: "gray",
                                    color: "white",
                                    position: "sticky",
                                    top: 0,
                                  }}
                                >
                                  <TableRow style={{ whiteSpace: "nowrap" }}>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        padding: 5,
                                        textAlign: "left",
                                      }}
                                    >
                                      Idea Description
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        padding: 5,
                                        textAlign: "center",
                                      }}
                                    >
                                      Employee Name
                                    </TableCell>

                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Group Name
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Date
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      Status
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontWeight: "bold",
                                        color: "white",
                                        textAlign: "center",
                                        padding: 5,
                                      }}
                                    >
                                      {/* View Innovation */}
                                    </TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {mapGetTableData?.map((item, key) => (
                                    <TableRow
                                      key={key}
                                      onClick={() => selectedRowFun(item, key)}
                                      className={
                                        key === selectRow?.index
                                          ? "selectedRowStyle"
                                          : ""
                                      }
                                      style={{
                                        backgroundColor:
                                          key === selectRow?.index
                                            ? "#77ACF1"
                                            : "",
                                      }}
                                    >
                                      <TableCell
                                        style={{
                                          textAlign: "left",
                                        }}
                                      >
                                        {item.Describe_idea_technology}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {item.emp_name}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {item.groupName}
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                        }}
                                      >
                                        {formatDate(item.created_at)}
                                      </TableCell>

                                      <TableCell
                                        style={{
                                          textAlign: "center",
                                          color:
                                            item.status === "Accepted"
                                              ? "green"
                                              : item.status === "Declined"
                                              ? "red"
                                              : "orange",
                                        }}
                                      >
                                        {item.status}
                                      </TableCell>

                                      <TableCell>
                                        <button
                                          onClick={() =>
                                            handleViewInnovationBut(item)
                                          }
                                        >
                                          View
                                        </button>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </div>
                        </Col>
                      )}
                    </div>
                  </Col>
                )}

                {section === "Dashboard" && (
                  <Col
                    xs={12}
                    className="ms-4 bg-light"
                    style={{ height: "100%", minHeight: "800px" }}
                  >
                    <div className="d-flex justify-content-end align-items-center mx-3">
                      <Navbar className="justify-content-end">
                        <Container>
                          <Navbar.Text className="">
                            Welcome, {user.emp_name}{" "}
                            <span className="logout fs-5">
                              <IoPowerSharp onClick={() => logoutUser()} />
                            </span>
                          </Navbar.Text>
                        </Container>
                      </Navbar>
                    </div>

                    <div>
                      <div>
                        <span className="dashboard-title">Dashboard</span>
                      </div>

                      <div
                        style={{ display: "flex", justifyContent: "center" }}
                      >
                        <div className="dashboard-card mt-5">
                          <ul className="list-group list-group-horizontal">
                            <li className="list-group-item systemlist">
                              <div className="row">
                                <span className="span-ap">
                                  {getInnovationCount.Accepted}
                                </span>
                                <span className="span-aptext">
                                  Approved Innovations
                                </span>
                                {/* <a className="link">View More</a> */}
                              </div>
                            </li>
                            <li className="list-group-item systemlist">
                              <div className="row">
                                <span className="span-rf">
                                  {getInnovationCount.Declined}
                                </span>
                                <span className="span-rftext">
                                  Rejected Innovations
                                </span>
                                {/* <a className="link">View More</a> */}
                              </div>
                            </li>
                            <li className="list-group-item systemlist">
                              <div className="row">
                                <span className="span-foh">
                                  {getInnovationCount.Pending}
                                </span>
                                <span className="span-fohtext">
                                  Pending Innovations
                                </span>
                                {/* <a className="link">View More</a> */}
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Col>
                )}
              </Col>
            </Row>
          </Container>
        </div>
      ) : (
        <div>{showErrorMessage()}</div>
      )}
    </div>
  );
}
