import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Navbar } from "react-bootstrap";
import ahanaInnovation from "../../images/AhanaInnovation.png";
import ahanaLogo from "../../images/ahanaLogo04.png";
import dashbord from "../../images/dashboard.png";
import ahanalogo from "../../images/ahanaLogo04.png";
import "./innovationReview.css";
import { useLocation } from "react-router-dom";
import { customFetch } from "../../utils/customFetch";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import NavDropdown from "react-bootstrap/NavDropdown";
import { useGlobalContext } from "../../Context/UserContext";
import { TiArrowBack } from "react-icons/ti";
import { showErrorMessage } from "../../utils/alert";
import { TbLogout2 } from "react-icons/tb";
import { IoPowerSharp } from "react-icons/io5";
import "react-toastify/dist/ReactToastify.css";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

export default function InnovationFormReview() {
  const { user, userLogout } = useGlobalContext();
  const [getSelectData, setGetSelectData] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  const navigate = useNavigate();
  const employee_Name = user.emp_name;

  const handleBack = () => {
    navigate(-1);
  };

  function logoutUser() {
    userLogout();
    navigate("/login");
  }
  const location = useLocation();

  useEffect(() => {
    const { rowData } = location.state || {}; // Using default value to avoid 'null'
    if (rowData) {
      setGetSelectData(rowData);
    }
  }, [location.state]);

  console.log("hh", getSelectData);

  const handleAccept = async () => {
    let Innovation_id = getSelectData.Innovation_id;

    try {
      const response = await customFetch.put(
        `/accpetInnovation/${Innovation_id}`
      );

      // Assuming the response.data contains a success message
      setSnackbarMessage("Accepted Successfully");
      setSnackbarOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDecline = async () => {
    let Innovation_id = getSelectData.Innovation_id;
    console.log("inside fun", Innovation_id);

    try {
      const response = await customFetch.put(
        `/declinInnovation/${Innovation_id}`
      );
      console.log(response.data);
      setSnackbarMessage("Declined Successfully");
      setSnackbarOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

    const handleOnhold = async () => {
    let Innovation_id = getSelectData.Innovation_id;

    try {
      const response = await customFetch.put(
        `/onholdInnovation/${Innovation_id}`
      );
      console.log(response.data);
      setSnackbarMessage("On Hold Successfully");
      setSnackbarOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

  const vertical = "top";
  const horizontal = "center";

  return (
    <>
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
            severity="success" // You can customize the severity based on your needs
          >
            {snackbarMessage}
          </MuiAlert>
        </Snackbar>
        <Row>
          <Col xs={3} className="p-0 justify-content-center">
            <div>
              <img
                className="mt-5"
                src={ahanalogo}
                alt="Lower Image"
                style={{ width: "50%", height: "5%", marginLeft: 75 }}
              />
            </div>
          </Col>
          <Col xs={9} className="p-4 bg-light" style={{ height: "100%" }}>
            <div className="d-flex justify-content-between align-items-center mx-3">
              <button style={{ width: "10%" }} onClick={handleBack}>
                Back{" "}
                <span style={{ fontSize: "15px" }}>
                  <TiArrowBack />
                </span>
              </button>{" "}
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

            <div className="innovation-review-list-col">
              <h3 className="heading">Innovation Details</h3>
              <div className="inside-card">
                <div className="d-flex">
                  <div className="e-img">
                    <img
                      src={dashbord}
                      alt="Dashboard"
                      style={{
                        borderRadius: "50%",
                        width: "40px",
                        height: "40px",
                        marginTop: "10px",
                        marginLeft: "20%",
                        marginRight: "5px",
                      }}
                    />
                  </div>
                  <div className="e-details">
                    <h6>
                      <b>Employee Name:</b> {getSelectData.emp_name}
                    </h6>
                    <h6>
                      <b>Empolyee ID:</b> {getSelectData.emp_id}
                    </h6>
                  </div>
                </div>
                <h6>
                  <b>Idea Description:</b>{" "}
                  {getSelectData.Describe_idea_technology}
                </h6>
                <h6>
                  <b>Marketing size:</b> {getSelectData.market_size}
                </h6>
                <h6>
                  <b>Target Audience:</b> {getSelectData.customer_target}
                </h6>
                <hr />

                <h6>
                  <b>Idea Caters:</b> {getSelectData.idea_caters}
                </h6>
              {getSelectData.artefacts_data !== null && (
                  <h6>
                  <b>Artefacts: </b>
                  <a
                   href={`${process.env.REACT_APP_UPLOAD_IMAGES_URL}/${getSelectData.artefacts_data}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "blue",
                      textDecoration: "underline",
                      cursor: "pointer",
                    }}
                  >
                    Click here to view
                  </a>
                  </h6>
                  )}
                
                {getSelectData.costingsheet_budget_data !== null && (
                  <h6>
                    <b>Cost Sheets: </b>
                    <a
                      href={`${process.env.REACT_APP_UPLOAD_IMAGES_URL}${getSelectData.costingsheet_budget_data}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "blue",
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                    >
                      Click here to view
                    </a>
                  </h6>
                )}
                <hr />
                <h5 style={{ textAlign: "center" }}>
                  <b>Competitor Analysis</b>
                </h5>
                <div className="f-footer">
                  <div className="d-flex" style={{ gap: "40px" }}>
                    <div>
                      <h5 style={{ marginLeft: "20px" }}>
                        {getSelectData.Competitors}
                      </h5>
                      <h6>Total Number of Competitors</h6>
                    </div>
                    {/* <div>
                        <h5 style={{ marginLeft: "20px" }}>XYZ Industries</h5>
                        <h6>Largest Compititor in XYZ domain</h6>
                      </div> */}
                    <div>
                      <h5 style={{ marginLeft: "20px" }}>
                        {getSelectData.shelflife_product} years
                      </h5>
                      <h6>Shelflife of the product</h6>
                    </div>
                  </div>
                </div>
              </div>
              {user &&
                user.designation === "Admin" &&
                user.emp_id !== getSelectData.emp_id && (
                  <div
                    className="footer-button d-flex mt-3"
                    style={{ gap: "20px" }}
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      style={{
                        color: "red",
                        backgroundColor: "white",
                        flex: 1,
                      }}
                      onClick={handleDecline}
                    >
                      Decline
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      style={{
                        color: "orange",
                        backgroundColor: "white",
                        flex: 1,
                      }}
                      onClick={handleOnhold}
                    >
                      On Hold
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      style={{
                        color: "white",
                        backgroundColor: "#846cfc",
                        flex: 1,
                      }}
                      onClick={handleAccept}
                    >
                      Accept
                    </Button>
                  </div>
                )}
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}
