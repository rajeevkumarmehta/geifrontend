import { Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { EventData } from "../../Services/StudentServices";
import { formatToLocalMonth } from "../../Services/StudentServices";
import "./Home.css"
import { styled } from '@mui/system';

const Event = () => {
  const [eventInfo, setEventInfo] = useState<any>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await EventData();
        setEventInfo(data);
      } catch (error) {
        console.error("Error fetching event data:", error);
      }
    };
    fetchData();
  }, []);

  if (eventInfo) {
    sessionStorage.setItem("branchId", eventInfo.branchid);
    sessionStorage.setItem("eventId", eventInfo.eventid);
    sessionStorage.setItem("cityId", eventInfo.cityid);
  }

  const EventDetailsTypography = styled(Typography)({
    fontSize: '1rem',
    fontWeight: 400,
    letterSpacing: '.00938em',
    lineHeight: 1.7,
    marginTop: '16px',
    textAlign: 'center',
  });

  return (
    <>
      <div className={`event-container`}>
        <Typography variant="h5" className="heading">
          <p className="event-info">
            Welcome to the {eventInfo?.note.split('\n').map((text: any, index: number) => {
              return(
                <span key={index}>{text} <br/></span>
              )
            })} 
            {eventInfo ? (
              <>
                {formatToLocalMonth(eventInfo.startdate)}
                {" - "}
                {formatToLocalMonth(eventInfo.enddate, 1, true)}
                <br />
                {eventInfo.venue}
              </>
            ) : (
              <span>No Event Found</span>
            )}
          </p>
        </Typography>
        {/* <Typography
          variant="body1"
          mt={2}
          className="details"
        > */}
        <EventDetailsTypography className="details">
          {/* TC Global simplifies international education, learning and mobility
          through connecting students, universities and a global community on a
          single platform. The platform enables students to study anywhere in
          the world in just a few steps, while powering education providers to
          market and recruit global students, at scale.
          To create a comprehensive and collaborative ecosystem.
          TC Global will deliver a transformative experience to
          all our consumers and ensure that our work catalyses
          the global citizens of tomorrow, today. */}

          TC Global simplifies international education, learning and mobility through
          connecting students, universities and a global community on a single platform.
          The platform enables students to study anywhere in the world in just a few
          steps, while powering education providers to market and recruit global students,
          at scale. There are over 1000+ education providers and over 80,000+ courses
          on the platform. We are on a mission to build a global mobility and learning
          community of students, people, industry, and partnerships, to help shape
          the global citizens of tomorrow, today.
        </EventDetailsTypography>
        {/* </Typography> */}
      </div >
    </>
  );
};

export default Event;
