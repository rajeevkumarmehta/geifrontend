import React, { useState, useEffect } from "react";
import { Box, Grid } from "@mui/material";
import "./AddUniversity.css";
import { TypographySet } from "../../Components/Typography";
import {
  eventCountryDesks,
  eventCountryList,
  eventStreamSpecialization,
  fastTractUniversities,
  getFastTrackUniversities,
  getStudentData,
  participateUniversities,
  participateUniversitiesList,
  participateUniversityCountryList,
  patchStudentId,
  studentRelevanUniversities,
} from "../../Services/StudentServices";
import UniversitySelection from "../../Components/UniversitySelection";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import GlobalSnackbar from "../../Components/SnackBar";
import { useLocation, useNavigate } from "react-router-dom";

interface universityCountrySelection {
  checked: boolean,
  compid: number,
  countryid: number,
  name: string,
  [key: string]: any;
}

const AddUniversity = () => {
  const [availableCountries, setAvailableCountries] = useState([]);
  const [availableSpecializations, setAvailableSpecializations] = useState<any>([]);
  const [universityList, setUniversityList] = useState<any>();
  const [studentData, setStudentData] = useState<any>();
  const [selectedUniversities, setSelectedUniversities] = useState<any>([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [eventCountryDesk, setEventCountryDesk] = useState<any>();
  const [universityCheckboxes, setUniversityCheckboxes] = useState<any>();
  const [isLoaderRunning, setIsLoaderRunning] = useState<boolean>(true);
  const [selectedUniversityCheckboxes, setSelectedUniversityCheckboxes] = useState<universityCountrySelection>({} as universityCountrySelection);
  const [getUniversities, setGetUniversities] = useState<any>();
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.down("lg"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const [universityCheckboxMark, setUniversityCheckboxMark] = useState<any>([])
  const [countryDeskCheckboxMark, setCountryDeskMark] = useState<any>([])
  const [isCheckAll, setIsCheckAll] = useState<boolean>(false)

  const location = useLocation();
  const initialSelectedData = location.state;

  let initialSelectedCountries: string[] = [];
  let initialSelectedSpecializations: string[] = [];

  if (initialSelectedData !== null && initialSelectedData?.length > 0) {
    const selectedCountry: any = [];
    selectedCountry.push(initialSelectedData[0].country_preference);
    initialSelectedCountries = selectedCountry[0]
      .split(", ")
      .map((country: any) => country.trim());

    initialSelectedSpecializations.push(initialSelectedData[0].specialization);
  }

  const [selectedOptions, setSelectedOptions] = useState<any>({
    country: initialSelectedCountries,
    special: initialSelectedSpecializations,
  });

  const eventId = sessionStorage.getItem("eventId");
  const studentId = sessionStorage.getItem("studentId");
  const id = sessionStorage.getItem("studentId");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          countryList,
          specialization,
          universityData,
          studentInfo,
          countryDeskData,
          appliedUniversities
        ] = await Promise.all([
          // eventCountryList(),
          participateUniversityCountryList(eventId),
          eventStreamSpecialization(),
          participateUniversitiesList(eventId),
          getStudentData(studentId, eventId),
          eventCountryDesks(eventId),
          getFastTrackUniversities(id, eventId)
        ]);

        const studentCountryPreferences = studentInfo?.country_preference
          .split(",")
          .map((item: any) => item.trim());
        const studentSpecializations = studentInfo?.specialization.split(",");

        const compIds = universityData
          ?.map((item: any) => item.compid)
          .join(",");
        const requestedData = {
          study_level: studentInfo?.level_of_study,
          countries: studentInfo?.country_preference.replace(/,\s+/g, ","),
          specializations: studentInfo?.specialization,
          universities: compIds,
          secondary_grade:
            studentInfo?.lastBoardScoring?.id === 2 ||
              studentInfo?.lastBoardScoring?.id === 5
              ? studentInfo?.score_req_category
              : studentInfo?.scoreRange?.percentage,
        };

        const relevantUniversities = await studentRelevanUniversities(
          requestedData
        );
        const universities = await participateUniversities(
          eventId,
          relevantUniversities
        );

        const newSelectedOptions = {
          ...selectedOptions,
          country: studentCountryPreferences,
          special: studentSpecializations,
        };

        const updatedCountryList = countryList?.map((item: any) =>
          (item.country === "UAE")
            ? { ...item, country: "United Arab Emirates" }
            : item
        );

        const updatedCountryDesk = countryDeskData?.filter((desk:any) => desk.compid !== 344666)

        setAvailableCountries(updatedCountryList);
        setAvailableSpecializations(specialization);
        setUniversityList(universityData);
        setStudentData(studentInfo);
        setSelectedOptions(newSelectedOptions);
        setEventCountryDesk(updatedCountryDesk);
        setSelectedUniversities(universities);
        setGetUniversities(appliedUniversities.map((item: any) => item.university))
        setIsLoaderRunning(false)

        setUniversityCheckboxMark(appliedUniversities.filter((item: any) => !item.university.toLowerCase().includes('desk')).map((item: any) => item.university))

        setCountryDeskMark(appliedUniversities.filter((item: any) => item.university.toLowerCase().includes('desk')).map((item: any) => item.university))

        // setSelectedUniversityCheckboxes(appliedUniversities.map((item: any) => ({...selectedUniversityCheckboxes, [item.university] :{
        //   checked: true,
        //   compid: item.university_id,
        //   countryid: item.countryid,
        //   name: item.university
        // }})))

        setSelectedUniversityCheckboxes((prevState) =>
          appliedUniversities.reduce((acc: any, item: any) => {
            acc[item.university] = {
              checked: true,
              compid: item.university_id,
              countryid: item.countryid,
              name: item.university,
            };
            return acc;
          }, { ...prevState })
        );

      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [eventId, studentId]);

  const handleCheckboxChange =
    (name: any, compid: any, countryid: any) => (event: any) => {
      const isChecked = event.target.checked;

      if (isChecked && universityCheckboxMark?.length >= 8) {
        setSnackbarMessage(
          "You can not select more than 8 universities."
        );
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        return;
      }
      setUniversityCheckboxMark((prev: string[]) =>
        isChecked ? [...prev, name] : prev.filter((uni) => uni !== name)
      );

      // setUniversityCheckboxes({
      //   ...universityCheckboxes,
      //   [name]: {
      //     name,
      //     checked: event.target.checked,
      //     compid: compid,
      //     countryid: countryid,
      //   },
      // });

      setUniversityCheckboxes(
        (prevSelected: any) => {
          if (isChecked) {
            return {
              ...universityCheckboxes,
              [name]: {
                name: name,
                checked: event.target.checked,
                compid: compid,
                countryid: countryid,
              },
            }
          }
          else {
            const updatedSelected = { ...prevSelected };
            delete updatedSelected[name];
            return updatedSelected;
          }
        }

      );

      setSelectedUniversityCheckboxes((prevSelected: any) => {
        if (isChecked) {
          return {
            ...prevSelected,
            [name]: {
              name: name,
              checked: event.target.checked,
              compid: compid,
              countryid: countryid,
            },
          }
        }
        else {
          const updatedSelected = { ...prevSelected };
          delete updatedSelected[name];
          return updatedSelected;
        }
      })
    };

  const handleCheckboxChangeSecond =
    (university: any, compid: any, countryid: any) => (event: any) => {
      const isChecked = event.target.checked;

      setCountryDeskMark((prev: string[]) =>
        isChecked ? [...prev, university] : prev.filter((cd) => cd !== university)
      );

      setSelectedUniversityCheckboxes((prevSelected: any) => {
        if (isChecked) {
          return {
            ...prevSelected,
            [university]: {
              name: university,
              checked: event.target.checked,
              compid: compid,
              countryid: countryid,
            },
          }
        }
        else {
          const updatedSelected = { ...prevSelected };
          delete updatedSelected[university];
          return updatedSelected;
        }
      })
    };

  const handleClose = () => {
    setSnackbarOpen(false);
  };

  const customObject = (data: any, selectedCheckboxes: any) => {
    const selectedCheckboxesArray = Object.values(selectedCheckboxes);
    const date = new Date();
    const stuId = parseInt(sessionStorage.getItem("studentId") || "");
    const eventId = sessionStorage.getItem("eventId");
    data = [...data, ...selectedCheckboxesArray];
    const arrayData = data
      ?.map((item: any) => {
        if (item && item.checked) {
          const { compid, countryid } = item;
          const obj = {
            university: item.name,
            university_id: compid,
            countryid: countryid,
            entereddate: date,
            eventid: eventId,
            virtual: true,
            student_id: stuId,
          };
          return obj;
        } else {
          return null;
        }
      })
      .filter(Boolean);

    return arrayData;
  };

  const navigate = useNavigate();

  const submitData = async (arrayData: any) => {
    setIsButtonLoading(true)
    await fastTractUniversities(arrayData)
      .then(() => {
        setSnackbarMessage("University Selected Successfully");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        navigate("/student/ebadge");
      })
      .catch((err: any) => {
        console.log(err);
      })
    setIsButtonLoading(false)
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
    let stuId: any = sessionStorage.getItem("studentId");
    let id = parseInt(stuId);
    const isAnyUniversitySelected = Object.values(
      selectedUniversityCheckboxes
    ).some((checkbox: any) => checkbox.checked);

    if (!isAnyUniversitySelected) {
      setSnackbarMessage(
        "Please select at least one university or country desk."
      );
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    const selectedTableCheckboxes = universityList?.filter((row: any) => {
      const index = universityList.findIndex(
        (item: any) => item?.university === row?.university
      );
      return selectedUniversityCheckboxes[`checkbox${index + 1}`];
    });

    const selectedUniversityNames = [
      ...selectedTableCheckboxes?.map((row: any) => row?.university),
    ];

    let data = customObject(
      selectedUniversityNames,
      selectedUniversityCheckboxes
    );

    // console.log("data" , data)

    submitData(data);

    setTimeout(() => {
      let value = { fast_track_status: "Completed" };
      patchStudentId(id, value);
    }, 2000);
  };

  const handleCountryChange = (
    event: React.ChangeEvent<{ value: any }>
  ) => {
    const { value } = event.target;
    const available = availableCountries.map((item: any) => item.country)
    value.map((item: any) => {
      if (Array.isArray(item)) {
        if (isCheckAll) {
          setSelectedOptions((prevData: any) => ({
            ...prevData,
            country: [],
          }))
          setIsCheckAll(!isCheckAll)
        }
        else {
          setSelectedOptions((prevData: any) => ({
            ...prevData,
            country:
            typeof available === "string"
            ? (available as string).split(",")
            : (available as string[])
          }))
          setIsCheckAll(!isCheckAll)
        }
      }
      else {
        setSelectedOptions((prevData: any) => ({
          ...prevData,
          country:
            typeof value === "string"
              ? (value as string).split(",")
              : (value as string[]),
        }))
      }
    })
  };

  const handleSpecializationChange = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    const { value } = event.target;
    setSelectedOptions((prevData: any) => ({
      ...prevData,
      special:
        typeof value === "string"
          ? (value as string).split(",")
          : (value as string[]),
    }));
  };

  // apply Filter
  const handleSelect = async () => {
    setIsLoaderRunning(true)
    let grade: any =
      studentData?.lastBoardScoring?.id === 2 ||
        studentData?.lastBoardScoring?.id === 5
        ? studentData?.score_req_category
        : studentData?.scoreRange?.percentage;

    const ids = universityList?.map((item: any) => item.compid).join(",");
    const country = selectedOptions?.country.join(",");
    const specialization = selectedOptions?.special.join(",");
    const study = studentData?.level_of_study;
    const requestedData = {
      study_level: study,
      countries: country,
      specializations: specialization,
      universities: ids,
      secondary_grade: grade,
    };

    let result = await studentRelevanUniversities(requestedData);
    if (!result) {
      setSnackbarMessage("Something went wrong");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } else {
      let response = await participateUniversities(eventId, result);
      setSelectedUniversities(response);
    }
    setUniversityCheckboxMark(getUniversities.filter((item: any) => !item.toLowerCase().includes('desk')))
    setIsLoaderRunning(false)
  };

  // clear Filter
  const handleClearFilter = async () => {
    setIsLoaderRunning(true)

    setSelectedOptions((prevData: any) => ({
      ...prevData,
      country: [],
      special: []
    }))

    // let grade: any =
    //   studentData?.lastBoardScoring?.id === 2 ||
    //     studentData?.lastBoardScoring?.id === 5
    //     ? studentData?.score_req_category
    //     : studentData?.scoreRange?.percentage;

    // const country = selectedOptions?.country.join(",");
    // const specialization = selectedOptions?.special.join(",");
    const ids = universityList?.map((item: any) => item.compid).join(",");
    const study = studentData?.level_of_study;

    const requestedData = {
      study_level: study,
      countries: '',
      specializations: '',
      universities: ids,
      secondary_grade: 0,
    };

    let result = await studentRelevanUniversities(requestedData);
    if (!result) {
      setSnackbarMessage("Something went wrong");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } else {
      let response = await participateUniversities(eventId, result);
      setSelectedUniversities(response);
    }

    setUniversityCheckboxMark(getUniversities.filter((item: any) => !item.toLowerCase().includes('desk')))
    setIsLoaderRunning(false)
  }

  const props = {
    selectedOptions: selectedOptions,
    setSelectedOptions,
    availableCountries: availableCountries,
    availableSpecializations: availableSpecializations,
    handleCountryChange,
    handleSpecializationChange,
    handleSelect,
    handleClearFilter,
    selectedUniversities: selectedUniversities,
    universityCheckboxes: universityCheckboxes,
    appliedUniversity: getUniversities,
    handleCheckboxChange,
    eventCountryDesk: eventCountryDesk,
    handleCheckboxChangeSecond,
    handleSubmit,
    isLoaderRunning,
    isButtonLoading,
    universityCheckboxMark,
    countryDeskCheckboxMark,
    // handleSelectAll
  };

  return (
    <>
      <Box
        className={`selectuniversity-container 
          ${isLargeScreen ? "mini-laptop-selectuniversity" : ""}
          ${isMediumScreen ? "tab-selectuniversity" : ""} 
          ${isSmallScreen ? 'mobile-selectuniversity' : ''}
      `}
      >
        <TypographySet redText="University" blackText="Selection" />
        <Grid container className="grid-container">
          <Grid item className="university-selection" md={12}>
            <div>
              <UniversitySelection {...props} />
            </div>
          </Grid>
        </Grid>
      </Box>
      <GlobalSnackbar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={handleClose}
      />
    </>
  );
};

export default AddUniversity;
