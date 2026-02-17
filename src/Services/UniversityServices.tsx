import makeApiCall from "./CommonApiService";
import axios, { AxiosRequestConfig } from "axios";
export const patchUniversityStudentCheckIn = (
  studentid: number,
  fastTrackId: number,
  updateData: any
) => {
  const token = sessionStorage.getItem("token");
  try {
    const { endPoint, method, data, headers } = {
      endPoint: `/university/student-checkin/${studentid}/${fastTrackId}`,
      method: "PATCH",
      data: updateData,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const result = makeApiCall(endPoint, method, data, headers);
    return result;
  } catch (err: any) {
    console.log(err);
  }
};

export const getEventFeedback = async (
  universityid: any,
  eventid: any,
  token: any
) => {
  const header = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
  const axiosConfig: AxiosRequestConfig = {
    headers: {
      ...header,
    },
  };
  try {
    const { endPoint } = {
      endPoint: `${process.env.REACT_APP_API_BASE_URL}/university/event-feedback/${universityid}/${eventid}`,
    };
    const result = await axios.get(endPoint, axiosConfig);
    return result;
  } catch (error: any) {}
};

export const postFeedBackDataUniversity = async (
  universityFeedBack: any,
  token: any
) => {
  const header = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
  const axiosConfig: AxiosRequestConfig = {
    headers: {
      ...header,
    },
  };
  try {
    const { endPoint, method, data } = {
      endPoint: "/university/event-feedback",
      method: "POST",
      data: universityFeedBack,
    };
    const response = await makeApiCall(
      endPoint,
      method,
      data,
      axiosConfig.headers
    );
    return response;
  } catch (error: any) {
    console.log(error.message);
  }
};

export const patchFeedbackDataUniversity = async (
  universityData: any,
  token: any,
  id: any
) => {
  const header = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
  const axiosConfig: AxiosRequestConfig = {
    headers: {
      ...header,
    },
  };
  try {
    const { endPoint, method, data } = {
      endPoint: `/university/event-feedback/${id}`,
      method: "PATCH",
      data: universityData,
    };
    await makeApiCall(
      endPoint,
      method,
      data,
      axiosConfig.headers
    );
    // console.log(response);
  } catch (error: any) {
    console.log(error.message);
  }
};

export const searchStudentInUniversityGrid = async (
  universityId: number,
  eventId: any,
  search: any,
  token: any
) => {
  try {
    const header = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    const axiosConfig: AxiosRequestConfig = {
      headers: {
        ...header,
      },
    };
    const { endPoint, method } = {
      endPoint: `/university/search/student/${universityId}/${eventId}/${search}`,
      method: "GET",
    };
    const result: any = await makeApiCall(
      endPoint,
      method,
      null,
      axiosConfig.headers
    );
    return result;
  } catch (err: any) {
    console.log(err);
  }
};

export const patchUniversityStudentInteraction = async (
  id: any,
  values: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/student-interaction/${id}`,
      method: "PATCH",
      data: values,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err: any) {
    console.log(err);
  }
};

export const postUniversityStudentInteraction = async (
  values: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/student-interaction`,
      method: "POST",
      data: values,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err: any) {
    console.log(err);
  }
};

export const putUniversityDelegate = async (
  id: any,
  values: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/delegate/${id}`,
      method: "PUT",
      data: values,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err: any) {
    console.log(err);
  }
};

export const getUniversityDelegateList = async (
  id: any,
  values: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/delegate/list/${id}`,
      method: "GET",
      data: values,
      header: headers,
    };
    const result = makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err: any) {
    console.log(err);
  }
};

export const universityDelegateAttendence = async (
  values: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/delegate/attendance`,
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

export const addUniversityDelegate = async (values: any, headers: any) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/delegate/add`,
      method: "POST",
      data: values,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err: any) {
    console.log(err);
  }
};

export const getUniversityStudentList = async (
  eventid: any,
  universityid: any,
  values: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/student/list/${universityid}/${eventid}`,
      method: "GET",
      data: values,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err) {
    console.log(err);
  }
};

export const studentRegistrationThroughUniversity = async (
  universityid: any,
  values: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/student/register/${universityid}`,
      method: "POST",
      data: values,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err: any) {
    console.log(err);
  }
};

export const getUniversityStudentInteraction = async (
  universityid: any,
  studentid: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: `/university/student-interaction/${universityid}/${studentid}`,
      method: "GET",
      data: null,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (err) {
    console.log(err);
  }
};

export const universityLogin = async (values: any, headers: any) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: "/university/login",
      method: "POST",
      data: values,
      header: headers,
    };
    const result = await makeApiCall(endPoint, method, data, header);
    return result;
  } catch (error: any) {
    return error.response.data.error.message;
  }
};
