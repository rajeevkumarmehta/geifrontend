import React, { useEffect, useState } from "react";
import "./University.css";
import { Typography } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { checkinHeader, rowDatas } from "../../Config/CheckinTable.ts";
import { useLocation, useNavigate } from "react-router-dom";
import { TypographySet } from "../../Components/Typography.tsx";
import ButtonClick from "../../Components/Buttons/ButtonClick.tsx";
import { patchUniversityStudentCheckIn } from "../../Services/UniversityServices.tsx";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

interface RowData {
  id: string;
  data: string;
}

const StudentCheckin: React.FC = () => {
  const navigate = useNavigate();
  const [dataRows, setDataRows] = useState<RowData[]>(rowDatas);
  const [showBtn, setShowBtn] = useState<boolean>(false);
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const location = useLocation();
  const studentData = location.state;
  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.between(0, 420));

  checkinHeader[1].label = studentData?.uniqueid;
  rowDatas[0].data = studentData?.first_name + " " + studentData?.last_name;
  rowDatas[1].data = studentData?.level_of_study;
  rowDatas[2].data = studentData?.specialization;
  rowDatas[3].data = studentData?.registration_type;
  rowDatas[4].data = `Fast Track - ${studentData?.fast_track_status}`;

  useEffect(() => {
    if (studentData && studentData.univ_desk_checkin_time !== null) {
      setShowBtn(true);
    }
  }, [studentData])

  if (studentData && studentData.univ_desk_checkin_time !== null) {
    const date = new Date(studentData.univ_desk_checkin_time);
    const uniDeskCheckTime = date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    rowDatas[5].data = uniDeskCheckTime;
  } else {
    const uniDeskCheckTime = "Yet to start";
    rowDatas[5].data = uniDeskCheckTime;
  }

  const studentid = studentData?.student_id;
  const fastTrackId = studentData?.id;
  const currentTime = new Date().toLocaleTimeString("en-US", { hour12: true });
  const updateStudent = {
    univ_desk_checkin_time: new Date().toISOString(),
  };

  const checkin = () => {
    const updatedRows = dataRows?.map((row: any) => {
      if (row?.data === "Yet to start") {
        return {
          ...row,
          data: currentTime,
        };
      }
      return row;
    });
    setShowBtn(true);
    setDataRows(updatedRows);

    const fetch = async () => {
      setIsButtonLoading(true)
      await patchUniversityStudentCheckIn(
        studentid,
        fastTrackId,
        updateStudent
      );
      setIsButtonLoading(false)
    };
    fetch();
  };

  const checkinNext = () => {
    navigate("/university/student-interaction", { state: studentData });
  };

  return (
    <>
      <div
        className={`studentCheckin 
          ${isMediumScreen ? "tab-studentCheckin" : ""}
          ${isSmallScreen ? "mobile-studentCheckin" : ""}
        `}
      >
        <div className="student-list-head">
          <TypographySet redText="Student" blackText="Check-In" />
        </div>
        <div>
          <Typography variant="h6" className="name">
            {studentData?.first_name} {studentData?.last_name} (
            <span className="black-head">
              Unique Id : {studentData?.uniqueid}
            </span>
            )
          </Typography>
        </div>
        <div className="checkin-stu">
          <TableContainer component={Paper} elevation={6}>
            <Table className="table-container" aria-label="simple table">
              <TableHead>
                <TableRow>
                  {checkinHeader?.map((item, index) => {
                    return (
                      <TableCell key={index} className="row-cell">
                        <b>{item.label}</b>
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableHead>
              <TableBody className="table-body">
                {dataRows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell component="th" scope="row">
                      {row.id}
                    </TableCell>
                    <TableCell>{row.data}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        <div className="button-box">
          {showBtn ? (
            <ButtonClick
              onClick={checkinNext}
              name="Start Interaction"
              variant="contained"
              className="check-button"
              hover="#D5263F"
            />
          ) : (
            <span className="checkin-box">
              <span className="note">
                Note : When we click on Check In button, then the Start
                Interaction button will be visible.
              </span>
              <ButtonClick
                onClick={checkin}
                name="Check in"
                variant="contained"
                className="check-button"
                hover="#D5263F"
                loading={isButtonLoading}
              />
            </span>
          )}
        </div>
      </div>
    </>
  );
};

export default StudentCheckin;
