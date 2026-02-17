import React, { useEffect, useState } from "react";
import "./University.css";
import { useNavigate } from "react-router-dom";
import BasicTable from "../../Components/Table";
import { header } from "../../Config/DelegateTable.ts";
import { TypographySet } from "../../Components/Typography";
import ButtonClick from "../../Components/Buttons/ButtonClick.tsx";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  getUniversityDelegateList,
  universityDelegateAttendence,
} from "../../Services/UniversityServices.tsx";

const DelegatesPage = () => {
  const [delegateList, setDelegateList] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [delegateData, setDelegataData] = useState([]);
  const [isLoaderRunning, setIsLoaderRunning] = useState(true);
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)

  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallScreen = useMediaQuery(theme.breakpoints.between(350,450));
  const isExtraSmallScreen = useMediaQuery(theme.breakpoints.between(0,370));

  const handleCheckboxChange = (selectedRows: any, delegateData: any) => {
    setDelegataData(delegateData);
    setSelectedRows(selectedRows);
  };

  const navigate = useNavigate();
  const handle = () => {
    navigate("/university/add-delegate");
  };
  const token = sessionStorage.getItem("token");
  useEffect(() => {
    const universityid = sessionStorage.getItem("universityid");
    const token = sessionStorage.getItem("token");
    let headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    const fetch = async () => {
      try {
        await getUniversityDelegateList(universityid, null, headers)
          .then((res: any) => {
            setDelegateList(res);
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (error: any) {
        console.log(error.message);
      }
      setIsLoaderRunning(false)
    };
    fetch();
  }, []);

  const handleNext = async () => {
    let headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    setIsButtonLoading(true)
    await universityDelegateAttendence(delegateData, headers)
      .then((res) => {
        navigate("/university/student-list");
      })
      .catch((err) => {
        console.log(err);
      });
    setIsButtonLoading(false)
  };

  return (
    <>
      <section className={`delegates 
                            ${isMediumScreen ? 'tab-delegates' : ''}
                            ${isSmallScreen ? 'mobile-delegates' : ''}
                            ${isExtraSmallScreen ? 'small-mobile-delegates' : ''}
                        `}>
        <div className="delegates-heading">
          <TypographySet redText="Who's at" blackText="TC Global?" />
        </div>
        <BasicTable
          //  @ts-ignore
          header={header}
          rowData={delegateList}
          onCheckboxChange={handleCheckboxChange}
          isLoaderRunning={isLoaderRunning}
        />
        <div className="button-container">
          <ButtonClick
            onClick={handle}
            name="Add Delegate"
            variant="contained"
            className="button-delegate"
            sx={{ backgroundColor: "#D5263F" }}
            hover="#D5263F"
          />
          <ButtonClick
            onClick={handleNext}
            name="Next"
            variant="contained"
            className="button-delegate"
            sx={{ backgroundColor: "#D5263F" }}
            hover="#D5263F"
            disabled={selectedRows.length === 0}
            loading={isButtonLoading}
          />
        </div>
      </section>
    </>
  );
};
export default DelegatesPage;
