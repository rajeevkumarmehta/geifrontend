import makeApiCall from "./CommonApiService";
import { AxiosRequestConfig } from "axios";
export const countryLoginApi = async (data: any) => {
  try {
    const apiParams = {
      endPoint: `country-desk/login`,
      method: "POST",
      body: data,
      headers: {
        "Content-Type": "application/json",
      },
    };
    const result = await makeApiCall(
      apiParams.endPoint,
      apiParams.method,
      apiParams.body,
      apiParams.headers
    );
    return result;
  } catch (error: any) {
    return error.response.data.error.message;
  }
};

export const getSearchStudent = async (eventid: string, searchdata: string) => {
  try {
    const { endPoint, method } = {
      endPoint: `/student/search/${eventid}/${searchdata}`,
      method: "GET",
    };
    let result = await makeApiCall(endPoint, method);
    return result;
  } catch (error: any) {
    console.log(error);
  }
};

export const getCounturyDeskStudentList = async (
  eventId: string,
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
      endPoint: `/country-desk/student-list/${eventId}`,
      method: "GET",
    };
    const result = await makeApiCall(
      endPoint,
      method,
      null,
      axiosConfig.headers
    );
    return result;
  } catch (error: any) {
    console.log(error);
  }
};

export const postCountryDeskStudentFastTrackUniversity = async (
  token: any,
  values: any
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
    const { endPoint, method, data, headers } = {
      endPoint: "/country-desk/student/fast-track-university",
      method: "POST",
      data: values,
      headers: axiosConfig.headers,
    };
    const result = await makeApiCall(endPoint, method, data, headers);
    return result;
  } catch (error) {
    console.log(error);
  }
};

// export const getUniversityStudentInteraction = async (
//   universityid: any,
//   studentid: any,
//   token: any
// ) => {
//   try {
//     const header = {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${token}`,
//     };
//     const axiosConfig: AxiosRequestConfig = {
//       headers: {
//         ...header,
//       },
//     };
//     const { endPoint, method, headers } = {
//       endPoint: `/university/student-interaction/${universityid}/${studentid}`,
//       method: "GET",
//       headers: axiosConfig.headers,
//     };
//     const result = await makeApiCall(endPoint, method, null, headers);
//     return result;
//   } catch (err) {
//     console.log(err);
//   }
// };

export const getUniversityStudentInteraction = async (
  studentid: any,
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
    const { endPoint, method, headers } = {
      endPoint: `/university/student-interaction/${studentid}`,
      method: "GET",
      headers: axiosConfig.headers,
    };
    const result = await makeApiCall(endPoint, method, null, headers);
    return result;
  } catch (err) {
    console.log(err);
  }
};

export const postUniversityStudentInteraction = async (
  values: any,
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
    const { endPoint, method, data, headers } = {
      endPoint: "/university/student-interaction",
      method: "POST",
      data: values,
      headers: axiosConfig.headers,
    };
    const result = await makeApiCall(endPoint, method, data, headers);
    return result;
  } catch (err) {
    console.log(err);
  }
};

export const patchUniversityStudentInteraction = async (
  // interactionid: any,
  values: any,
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
    const { endPoint, method, data, headers } = {
      // endPoint: `/university/student-interaction/${interactionid}`,
      endPoint: `/university/student-interaction`,
      method: "PATCH",
      data: values,
      headers: axiosConfig.headers,
    };
    const result = await makeApiCall(endPoint, method, data, headers);
    return result;
  } catch (err) {
    console.log(err);
  }
};

export const forgotPassword = async (values: any) => {
  try {
    const { endPoint, method, data } = {
      endPoint: "/country-desk/forgot-password",
      method: "POST",
      data: { email: values },
    };
    const result = await makeApiCall(endPoint, method, data);
    return result;
  } catch (error: any) {
    console.log(error);
  }
};

export const studentRegistrationThroughCountryDesk = async (
  values: any,
  headers: any
) => {
  try {
    const { endPoint, method, data, header } = {
      endPoint: "/country-desk/student/register",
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
