import { useEffect, useMemo, useState } from "react";
import { Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import "./University.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { TypographySet } from "../../Components/Typography";
import { GlobalDropdown } from "../../Components/Dropdown/Dropdown";
import ButtonClick from "../../Components/Buttons/ButtonClick.tsx";
import {
  getUniversityStudentInteraction,
  patchUniversityStudentCheckIn,
  patchUniversityStudentInteraction,
  postUniversityStudentInteraction,
} from "../../Services/UniversityServices.tsx";
import TableStudent from "../../Components/StudentInteractionTable.tsx";
import { boolean } from "yup";
import { getStudentData } from "../../Services/StudentServices.tsx";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const option = [
  {
    value: "Get them to Apply",
    label: "Get them to Apply",
  },
  {
    value: "Get them to Accept/ Pay Deposit",
    label: "Get them to Accept/ Pay Deposit",
  },
  {
    value: "TC Global to connect with us to discuss the case",
    label: "TC Global to connect with us to discuss the case",
  },
  { value: "No Action Needed", label: "No Action Needed" },
];

const StudentInteractionFeedback = () => {
  const [selectedDropdown, setSelectedDropdown] = useState<string>("");
  const [course, setCourse] = useState<string>("");
  const [comments, setComments] = useState<string>("");
  const [studentData, setStudentData] = useState<any>();
  const [interactedData, setInteractedData] = useState<any>();
  const [getStudent, setGetStudent] = useState<any>({});
  const [radioValues, setRadioValues] = useState({
    probability: "",
    apply: "",
    applicationFeeWaiver: boolean,
    scholarship: boolean,
    alreadyAnApplicant: boolean,
    englishLangWaiver: boolean,
    holdingOffer: boolean,
  });
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const isExtraSmallScreen = useMediaQuery(theme.breakpoints.between(0, 370));

  const checkinHeader = useMemo(
    () => [
      { id: "uniqueid", label: "Unique Id", align: "" },
      {
        id: studentData?.uniqueid,
        label: studentData?.uniqueid,
        align: "left",
      },
    ],
    [studentData]
  );
  const updatedRows = useMemo(
    () => [
      {
        id: "Name",
        data: studentData
          ? studentData?.first_name + " " + studentData?.last_name
          : null,
      },
      {
        id: "Level Of Study",
        data: studentData ? studentData?.level_of_study : null,
      },
      {
        id: "Specialization",
        data: studentData ? studentData?.specialization : null,
      },
      {
        id: "Admission year",
        data: studentData ? studentData?.admission_year : null,
      },
      {
        id: "Last academic qualification",
        data: studentData ? studentData?.last_educational_level : null,
      },
      {
        id: "Board",
        data: getStudent ? getStudent?.lastBoardScoring?.board : null,
      },
      {
        id: "Score Type",
        data: getStudent?.board_type
          ? getStudent?.board_type === 1
            ? "Grade"
            : getStudent?.board_type === 2
              ? "Percentage"
              : getStudent?.board_type === 3
                ? "Points"
                : getStudent?.lastBoardScoring?.board
          : null,
      },
      {
        id: "Score achieved/expected",
        data: getStudent
          ? getStudent?.lastBoardScoring?.id === 2 ||
            getStudent?.lastBoardScoring?.id === 5
            ? getStudent?.score_req_category
            : getStudent?.scoreRange?.score
          : null,
      },
    ],
    [studentData, getStudent]
  );

  const navigate = useNavigate();
  const location = useLocation();
  const token = sessionStorage.getItem("token");
  const universityid = sessionStorage.getItem("universityid");
  const studentid = studentData?.id;
  const connectUnivDelegate = sessionStorage.getItem("connect_univ_deligate");
  const updatedRating = interactedData?.university_feedback;
  const eventId = sessionStorage.getItem("eventId");
  useEffect(() => {
    const stuData = location.state;
    setStudentData(stuData);
    const universityid = sessionStorage.getItem("universityid");
    const studentid = studentData?.student_id;
    if (studentid) {
      const student = async () => {
        let result = await getStudentData(studentid, eventId);
        setGetStudent(result);
      };
      student();
    }

    if (studentid) {
      const student = async () => {
        let result = await getStudentData(studentid, eventId);
        setGetStudent(result);
      };
      student();
    }
    if (
      studentData?.connect_univ_deligate === "yes" ||
      (studentid && connectUnivDelegate)
    ) {
      const fetchData = async () => {
        let headers = {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        };
        await getUniversityStudentInteraction(universityid, studentid, headers)
          .then((res) => {
            if (res) {
              sessionStorage.setItem("interaction_id", res?.interaction_id);
              setInteractedData(res);
              setCourse(res?.course_recommended);
              setComments(res?.perspectivecomments);
              setSelectedDropdown(res?.decision);
              setRadioValues({
                probability: res.conversion_probability || "",
                apply: res.apply || "",
                applicationFeeWaiver: res.application_fee_waiver,
                scholarship: res.scholarship,
                alreadyAnApplicant: res.already_an_applicant,
                englishLangWaiver: res.english_lang_waiver,
                holdingOffer: res.holding_offer,
              });
            } else {
              // console.log("Did not get Response");
            }
          })
          .catch((error) => {
            console.log(error.message);
          });
      };
      fetchData();
    }
  }, [
    location.state,
    studentData,
    studentid,
    token,
    universityid,
    connectUnivDelegate,
    eventId,
  ]);

  const handleDropdown = (e: any) => {
    const value = e.target.value;
    setSelectedDropdown(value);
  };

  const handleCourse = (e: any) => {
    const value = e.target.value;
    setCourse(value);
  };

  const handleComments = (e: any) => {
    const value = e.target.value;
    setComments(value);
  };

  useEffect(() => {
    setSelectedDropdown(interactedData?.decision);
    setCourse(interactedData?.course_recommended);
    setComments(interactedData?.perspectivecomments);
  }, [interactedData]);

  const handleRadioChange = (group: any, value: any) => {
    setRadioValues({
      ...radioValues,
      [group]: value,
    });
  };
  const props = {
    radioValues: radioValues,
    handleRadioChange,
  };
  const interactionData = {
    student_id: studentData?.student_id,
    compid: [studentData?.university_id],
    conversion_probability: radioValues?.probability,
    apply: radioValues?.apply,
    application_fee_waiver:
      radioValues?.applicationFeeWaiver === null
        ? boolean
        : radioValues?.applicationFeeWaiver,
    scholarship:
      radioValues?.scholarship === null ? boolean : radioValues?.scholarship,
    already_an_applicant:
      radioValues?.alreadyAnApplicant === null
        ? boolean
        : radioValues?.alreadyAnApplicant,
    english_lang_waiver:
      radioValues?.englishLangWaiver === null
        ? boolean
        : radioValues?.englishLangWaiver,
    holding_offer:
      radioValues?.holdingOffer === null ? boolean : radioValues?.holdingOffer,
    decision: selectedDropdown || "",
    course_recommended: course || "",
    perspectivecomments: comments || "",
  };
  // console.log(studentData?.connect_univ_deligate !== (undefined || null),connectUnivDelegate);

  let handle;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
  if (studentData?.connect_univ_deligate === "yes" || connectUnivDelegate) {
    handle = (e: any) => {
      e.preventDefault();
      setIsButtonLoading(true)
      const updatedInteractionData = {
        ...interactionData,
        compid: studentData?.university_id,
      }
      const fetchData = async () => {
        await patchUniversityStudentInteraction(
          interactedData?.interaction_id,
          updatedInteractionData,
          headers
        )
          .then((res) => {
            navigate("/university/student-feedback", {
              state: { updatedRating },
            });
            if (res) {
              setStudentData(res);
              // console.log(res);
            }
          })
          .catch((error) => {
            console.log(error.message);
          });
          setIsButtonLoading(false)
      };
      fetchData();
    };
  } else {
    handle = (e: any) => {
      e.preventDefault();
      setIsButtonLoading(true)
      const fetch = async () => {
        await postUniversityStudentInteraction(interactionData, headers)
          .then((res) => {
            patchApi();
            setInteractedData(res);
            // console.log("interaction data of student",res)
            sessionStorage.setItem("interaction_id", res[0]?.interaction_id);
            sessionStorage.setItem("connect_univ_deligate", "yes");
            navigate("/university/student-feedback", {
              state: { studentData },
            });
          })
          .catch((error) => {
            console.log(error.message);
          });
          setIsButtonLoading(false)
      };
      fetch();
    };
  }
  const patchApi = () => {
    const values = { connect_univ_deligate: "yes" };
    try {
      patchUniversityStudentCheckIn(
        studentData.student_id,
        studentData.id,
        values
      );
      // console.log(result);
    } catch (err) {
      console.log(err);
    }
  };
  const required = true;

  return (
    <>
      <div className={`interactionFeedback 
        ${isSmallScreen ? 'mobile-interactionFeedback' : ''}
        ${isExtraSmallScreen ? 'small-mobile-interactionFeedback' : ''}
      `}>
        <div className="interaction-head">
          <TypographySet redText="Student" blackText="Interaction Feedback" />
        </div>
        <div>
          <Typography variant="h6" color="#d5263f" className="name">
            {studentData?.first_name} {studentData?.last_name} (
            <span className="black-head">
              Unique Id : {studentData?.uniqueid}
            </span>
            )
          </Typography>
        </div>
        <div className="updated-checkin">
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
              <TableBody className="updatedrows-body">
                {updatedRows.map((row) => (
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
        <form onSubmit={handle}>
          <div className="details-grid">
            <TableStudent {...props} />
            <div className="drop">
              <GlobalDropdown
                required={required}
                label="Follow Up Action"
                value={selectedDropdown}
                options={option}
                onChange={handleDropdown}
              />
            </div>
            <div className="textarea">
              <textarea
                value={course}
                onChange={handleCourse}
                placeholder="Course Recommended"
              ></textarea>
              <textarea
                value={comments}
                onChange={handleComments}
                placeholder="Comments"
              ></textarea>
            </div>
            <div className="checkin-btn">
              <ButtonClick
                type="submit"
                name="Submit"
                variant="contained"
                className="submit-btn"
                hover="#D5263F"
                loading={isButtonLoading}
              />
            </div>
          </div>
        </form>
      </div>
    </>
  );
};
export default StudentInteractionFeedback;
