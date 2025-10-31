import React, { useEffect, useState } from "react";
import ahanaLogo from "../../images/ahanaLogo04.png";
import "./InnovationTable.css";
import { Button, Table } from "react-bootstrap";
import { customFetch } from "../../utils/customFetch";

export default function InnovationTable() {
  const [selectRow, setSelectRow] = useState([]);

  const selectedRowFun = (item, index) => {
    console.log("entering into selectrow function");
    let list = { ...item, index: index };
    setSelectRow(list);
  };

  console.log("selectRow", selectRow);

  const list = [
    {
      employee: "Jhon",
      designation: "Associate S/E",
      team: "ADM",
      manager: "XYZ",
      review: "Pqr",
      comments: "Opq",
    },
    {
      employee: "Joy",
      designation: "Associate S/E",
      team: "ADM",
      manager: "XYZ",
      review: "Pqr",
      comments: "Opq",
    },
  ];


  return (
    <>
      <div className="background-container">
        <img src={ahanaLogo} alt="Ahana Logo" />
        <div className="white-card">
          <h3 className="heading mt-3">Innovation Review List</h3>
          <div className="review-button">
            <Button
              size="sm mb-3"
              style={{
                color: "white",
                backgroundColor: "#846cfc",
                marginLeft: "70%",
                marginRight: "auto",
                display: "block",
              }}
            >
              View Innovation
            </Button>
          </div>
          <div
            className="innovation-table"
            style={{
              maxHeight: "400px",
              overflow: "auto",
            }}
          >
            <Table responsive striped bordered hover size="sm">
              <thead>
                <tr>
                  <th>Discription</th>
                  <th>Employee Name</th>
                  <th>Team</th>
                  <th>Manager</th>
                  <th>Review</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                {list.map((item, key) => (
                  <tr
                    key={key}
                    onClick={() => selectedRowFun(item, key)}
                    // className={key === selectRow?.index ? "selectedrowclr" : ""}
                    style={{
                      backgroundColor: key === selectRow?.index ? "red" : "",
                    }}
                  >
                    <td>{item.employee}</td>
                    <td>{item.designation}</td>
                    <td>{item.team}</td>
                    <td>{item.manager}</td>
                    <td>{item.review}</td>
                    <td>{item.comments}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
    </>
  );
}
