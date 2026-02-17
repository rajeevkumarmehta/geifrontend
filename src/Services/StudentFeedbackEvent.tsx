import makeApiCall from "./CommonApiService";

export const studentSearch = async (eventId: number | any, data: any) => {
  try {
    const { endPoint, method } = {
      endPoint: `student/search/${eventId}/${data}`,
      method: "GET",
    };
    const result = await makeApiCall(endPoint, method);
    return result;
  } catch (err: any) {
    console.log(err);
  }
};
