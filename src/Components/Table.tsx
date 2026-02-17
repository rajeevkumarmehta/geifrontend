import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import "./Common.css";
import { useNavigate } from "react-router-dom";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";
import Loader from "../Components/Loader";

// Define interfaces for types used in the component
interface RowData {
  firstname: string;
  lastname: string;
  email: string;
  mobile: string;
  designation: string;
  department: string;
  contactid: number;
}

interface TableColumn {
  label: string;
  align: "left" | "right" | "center" | "justify" | "inherit";
}
interface DelegateData {
  delegate_id: number;
  event_id_val: string; // Assuming it's a string based on sessionStorage.getItem() return type
  attendence: boolean;
  tstp: Date;
}

interface GlobalTableProps {
  header: TableColumn[];
  rowData: RowData[];
  onCheckboxChange: (
    selectedRows: RowData[],
    delegateData: DelegateData[]
  ) => void;
  isLoaderRunning: boolean;
}

export default function GlobalTable({
  header,
  rowData,
  onCheckboxChange,
  isLoaderRunning
}: GlobalTableProps) {
  // State to manage selected rows
  const [selectedRows, setSelectedRows] = useState<RowData[]>([]);

  // Get navigation function from react-router
  const navigate = useNavigate();

  // Handle checkbox change
  const handleCheckboxChange = (row: RowData) => {
    setSelectedRows((prevSelectedRows) => {
      // Copy previous selected rows
      const newSelected = [...prevSelectedRows];

      // Check if the row is already selected
      const selectedIndex = newSelected.indexOf(row);

      // Get current date and event ID from session storage
      const currentDateTime = new Date();
      const eventid = sessionStorage.getItem("eventId");

      // If the row is not selected, add it to selected rows, otherwise remove it
      if (selectedIndex === -1) {
        newSelected.push(row);
      } else {
        newSelected.splice(selectedIndex, 1);
      }

      // Create delegate data based on selected rows
      const updatedDelegateData: any = newSelected.map((selectedRow) => ({
        delegate_id: selectedRow.contactid,
        attendence: true,
        event_id_val: eventid,
        tstp: currentDateTime,
      }));

      // Call the callback function with updated selected rows and delegate data
      onCheckboxChange(newSelected, updatedDelegateData);

      return newSelected;
    });
  };

  // Handle edit button click
  const handleEdit = (index: number) => {
    // Navigate to edit page with selected row data
    navigate("/university/edit-delegate", { state: rowData[index] });
  };

  return (
    <TableContainer component={Paper} elevation={6}>
      <Table className="table-container" aria-label="simple table">
        <TableHead>
          <TableRow>
            {/* Render table header */}
            <TableCell />
            {header?.map((item, index) => (
              <TableCell key={index} align={item.align} className="head-cell">
                <b>{item.label}</b>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody className="table-body">
          {/* Render table rows */}
          {/*  */}
          {isLoaderRunning ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="row-cell"
                component="th"
                scope="row"
                align="center"
              >
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Loader size="1.5rem" />
                </div>
              </TableCell>
            </TableRow>
          ) : (
            <>
              {rowData.length !== 0 ? (
                rowData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="row-cell" padding="checkbox">
                      {/* Render checkbox for each row */}
                      <Checkbox
                        checked={selectedRows.indexOf(row) !== -1}
                        onChange={() => handleCheckboxChange(row)}
                        className="checkbox"
                      />
                    </TableCell>
                    {/* Render row data cells */}
                    <TableCell
                      className="row-cell"
                      component="th"
                      scope="row"
                      align="center"
                    >
                      {row.firstname} {row.lastname}
                    </TableCell>
                    <TableCell className="row-cell" align="center">
                      {row.email}
                    </TableCell>
                    <TableCell className="row-cell" align="center">
                      {row.mobile}
                    </TableCell>
                    <TableCell className="row-cell" align="center">
                      {row.designation}
                    </TableCell>
                    <TableCell className="row-cell" align="center">
                      {row.department}
                    </TableCell>
                    <TableCell className="row-cell" align="center">
                      {/* Render edit button */}
                      <Button
                        variant="text"
                        className="edit-button"
                        onClick={() => handleEdit(index)}
                      >
                        <ModeEditOutlineRoundedIcon sx={{ color: "#d5263f" }} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="row-cell"
                    component="th"
                    scope="row"
                    align="center"
                  >
                    No records found
                  </TableCell>
                </TableRow>
              )}
            </>
          )}
          {/*  */}

        </TableBody>
      </Table>
    </TableContainer>
  );
}
