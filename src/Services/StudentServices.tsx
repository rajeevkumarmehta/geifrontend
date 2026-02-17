import axios from "axios";
import makeApiCall from "./CommonApiService";

export const studentLogin = async (eventId: number, data: any) => {
  try {
    const { endPoint, method } = {
      endPoint: `student/search/${eventId}/${data}`,
      method: "GET",
    };
    const result = await makeApiCall(endPoint, method);
    return result;
  } catch (err) {
    console.log(err);
  }
};

// for gea for Outreach 
export const referenceSchoolCollege = async (eventId: any) => {
  try{
    const {endPoint, method} = {
      endPoint: `/reference-school-college/${eventId}`,
      method: 'GET'
    }
    const result = await makeApiCall(endPoint, method)
    return result
  }
  catch(err)
  {
    console.log(err)
  }
}

// for gei city based school college
// export const referenceSchoolCollege = async (cityId: any) => {
//   try{
//     const {endPoint, method} = {
//       endPoint: `/getSchoolCollegeMaster/${cityId}`,
//       method: 'GET'
//     }
//     const result = await makeApiCall(endPoint, method)
//     return result
//   }
//   catch(err)
//   {
//     console.log(err)
//   }
// }

export const patchRegistration = async(studentId: number, values: any) => {
  try {
    const {endPoint, method, data} = {
      endPoint: `student/ref-school/${studentId}`,
      method : 'PATCH',
      data: values
    }
    const result = await makeApiCall(endPoint, method, data)
    return result
  } catch (err)
  {
    console.log(err)
    return err
  }
}

export const studentRegistration = async (values: any, headers: any) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: "/student/create",
      method: "POST",
      data: values,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err) {
    console.log(err);
  }
};

export const EventData = async () => {
  try {
    const apiParams = { endPoint: "event", method: "GET" };
    const result = await makeApiCall(apiParams.endPoint, apiParams.method);
    return result[0];
  } catch (error: any) {
    console.log(error);
  }
};

export const eventStreamSpecialization = async () => {
  try {
    const apiParams = {
      endPoint: "/event/stream-specialization/list",
      method: "GET",
    };

    const result = await makeApiCall(apiParams.endPoint, apiParams.method);
    return result;
  } catch (error: any) {
    console.error("Error fetching event stream specialization:", error);
  }
};

export const eventCountryList = async () => {
  try {
    const apiParams = {
      endPoint: `/event/countries`,
      method: "GET",
    };
    const result = await makeApiCall(apiParams.endPoint, apiParams.method);
    return result;
  } catch (error: any) {
    console.log(error);
  }
};

export const participateUniversityCountryList = async (eventid:any) => {
  try {
    const apiParams = {
      endPoint: `/event/participate-countries/${eventid}`,
      method: "GET",
    };
    const result = await makeApiCall(apiParams.endPoint, apiParams.method);
    return result;
  } catch (error: any) {
    console.log(error);
  }
};

export const lastAcademicQualification = async () => {
  try {
    const apiParams = {
      endPoint: "/event/last-board-score/list/pg",
      method: "GET",
    };
    const result: [] = await makeApiCall(apiParams.endPoint, apiParams.method);
    if (Array.isArray(result) && result.length > 0) {
      return result;
    }
  } catch (error: any) {
    console.log(error);
  }
};

export const lastBoardScore = async () => {
  try {
    const apiParams = {
      endPoint: "/event/last-board-score/list/ug",
      method: "GET",
    };
    const result: [] = await makeApiCall(apiParams.endPoint, apiParams.method);
    return result;
  } catch (error: any) {
    console.log(error);
  }
};

export const scoreAchieved = async (selectedScoreType: any) => {
  if (selectedScoreType) {
    try {
      const apiParms = {
        endPoint: `/event/score-range/list/${selectedScoreType}`,
        method: "GET",
      };
      const result = await makeApiCall(apiParms.endPoint, apiParms.method);
      if (Array.isArray(result) || result.length === 0) {
        return result;
      }
    } catch (error: any) {
      console.log(error.message);
    }
  }
};

export const scoreAchieved1 = async (selectedScoreType: any) => {
  if (selectedScoreType) {
    try {
      const apiParms = {
        endPoint: `/event/score-range/list/${selectedScoreType}`,
        method: "GET",
      };
      let response: any = await makeApiCall(apiParms.endPoint, apiParms.method);
      return response;
    } catch (error: any) {
      console.log(error);
    }
  }
};

export const getFeedbackDetail = async (studentId: number) => {
  try {
    const { endPoint, method } = {
      endPoint: `/student/event-feedback/${studentId}`,
      method: "GET",
    };
    const fetch = await makeApiCall(endPoint, method);
    return fetch;
  } catch (error: any) {
    console.log(error.message);
  }
};

export const postFeedbackData = async (feedback: any) => {
  try {
    const { endPoint, method, data } = {
      endPoint: "/student/event-feedback",
      method: "POST",
      data: feedback,
    };
    const response = await makeApiCall(endPoint, method, data);
    console.log(response);
  } catch (error: any) {
    console.log(error.message);
  }
};

export const patchFeedbackData = async (id: any, feedback: any) => {
  try {
    const { endPoint, method, data } = {
      endPoint: `/student/event-feedback/${id}`,
      method: "PATCH",
      data: feedback,
    };
    const response = await makeApiCall(endPoint, method, data);
    return response;
  } catch (error: any) {
    console.log(error.message);
  }
};

export const patchStudentId = async (id: number, values: any) => {
  try {
    const { endPoint, method, data } = {
      endPoint: `/student/${id}`,
      method: "PATCH",
      data: values,
    };
    const result = await makeApiCall(endPoint, method, data);
    return result;
  } catch (error: any) {
    console.log(error);
    return error
  }
};

export const participateUniversitiesList = async (eventId: any) => {
  try {
    const { endPoint, method } = {
      endPoint: `/event/participate-universities/${eventId}`,
      method: "GET",
    };
    const result = await makeApiCall(endPoint, method);
    return result;
  } catch (error: any) {
    console.log(error);
  }
};

export const machineLearningApi = (data: any) => {
  axios
    .post(
      "http://frodo-tcglobal-ml-api-nlb-1741537875.ap-southeast-1.elb.amazonaws.com/universities/relevant",
      data
    )
    .then((res) => {
      console.log(res);
    })
    .catch((error) => {
      console.log(error);
    });
};

export const formatToLocalMonth = (
  timestamp: number,
  addMonth: number = 0,
  includeYear: boolean = false
) => {
  const date = new Date(timestamp);
  date.setMonth(date.getMonth() + addMonth); // Add 1 to the month if needed

  const options: Intl.DateTimeFormatOptions = {
    month: "long",
  };

  if (includeYear) {
    options.year = "numeric";
  }

  const localMonthString = date.toLocaleDateString("en-US", options);
  return localMonthString;
};

export const getStudentData = async (id: any, eventId: any) => {
  try {
    const { endPoint, method } = {
      endPoint: `/student/${id}/${eventId}`,
      method: "GET",
    };
    const response = await makeApiCall(endPoint, method);
    return response;
  } catch (error: any) {
    console.log(error);
  }
};

export const eventCountryDesks = async (id: any) => {
  try {
    const { endPoint, method } = {
      endPoint: `/event/country-desks/${id}`,
      method: "GET",
    };
    const response = await makeApiCall(endPoint, method);
    return response;
  } catch (error: any) {
    console.log(error);
  }
};

export const participateUniversities = async (id: any, values: any) => {
  try {
    const params = {
      offset: 0,
      limit: 100,
      skip: 0,
      order: "university",
      where: {
        eventid: id,
        compid: { inq: values },
      },
      include: [
        {
          relation: "country",
        },
      ],
    };
    const url = `${
      process.env.REACT_APP_API_BASE_URL
    }/event/participate-universities/list?filter=${JSON.stringify(params)}`;

    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const fastTractUniversities = async (arrayData: any) => {
  try {
    const { endPoint, method, data } = {
      endPoint: "/student/fast-track-universities",
      method: "POST",
      data: arrayData,
    };
    let result = await makeApiCall(endPoint, method, data);
    return result;
  } catch (err) {
    console.log(err);
  }
};

export const getFastTrackUniversities = async (
  studentid: any,
  eventid: any
) => {
  try {
    const { endPoint, method } = {
      endPoint: `/student/fast-track-universities/${studentid}/${eventid}`,
      method: "GET",
    };
    const result = await makeApiCall(endPoint, method);
    // console.log(result)
    return result;
  } catch (error: any) {
    console.log(error);
  }
};

export const studentRelevanUniversities = async (values: any) => {
  try {
    const { endPoint, method, data } = {
      endPoint: `/student/relevant-universities`,
      method: "POST",
      data: values,
    };
    const result = await makeApiCall(endPoint, method, data);
    return result;
  } catch (error: any) {
    console.log(error);
  }
};
