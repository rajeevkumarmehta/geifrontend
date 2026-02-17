import * as Yup from "yup";

export const CheckInSchema = (previousEducationVisible: boolean) => Yup.object().shape({
  email: Yup.string().email("Invalid Email"),
  mobile: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be at least 10 digits")
    .nullable(),
  // uniqueId: Yup.string().matches(
  //   /^[A-Za-z]{4}\d{4}$/,
  //   "Must be 4 letters followed by 4 digits"
  // ),

  // Conditionally require howDidYouHear based on previousEducationVisible
  howDidYouHear: Yup.string().when([], {
    is: () => previousEducationVisible,
    then: () => Yup.string().required("Please select the Option"),
    otherwise: () => Yup.string().notRequired(),
  }),

     // universityList depends on howDidYouHear being "My School/University told me"
   universityList: Yup.string().when('howDidYouHear', {
    is: (howDidYouHear: string) => previousEducationVisible && howDidYouHear === "My School/University told me",
    then: () => Yup.string().required("Please select your University/School"),
    otherwise: () => Yup.string().notRequired(),
  }),

   // universityName depends on universityList being "Others"
  universityName: Yup.string().when("universityList", {
    is: (universityList: string) => previousEducationVisible && universityList === "Others",
    then: () =>
      Yup.string().required("Please enter your University/School Name"),
    otherwise: () => Yup.string().notRequired(),
  }),

  // universityList: Yup.string().when(["howDidYouHear"], {
  //   is: (howDidYouHear:string) =>
  //     howDidYouHear === "My School/University told me",
  //   then: () => Yup.string().required("Please select your University/School"),
  //   otherwise: () => Yup.string().notRequired(),
  // }),
  // universityName: Yup.string().when(["universityList", "$"], {
  //   is: (universityList: string) =>
  //     universityList === "Others",
  //   then: () => Yup.string().required("Please enter your University/School Name"),
  //   otherwise: () => Yup.string().notRequired(),
  // }),

  // Please select your University/School
  // howDidYouHear: Yup.string().required("Please select the Option"),
  // universityList: Yup.string().when("howDidYouHear", {
  //   is: (howDidYouHear: any) =>
  //     howDidYouHear === "My School/University told me",
  //   then: () => Yup.string().required("My School/University told me"),
  //   otherwise: () => Yup.string().notRequired(),
  // }),
  // universityName: Yup.string().when("universityList", {
  //   is: (universityList: any) => universityList === "Others",
  //   then: () =>
  //     Yup.string().required("Please enter your University/School Name"),
  //   otherwise: () => Yup.string().notRequired(),
  // }),
});

export const ProfileSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(3, "First Name should includes 3 characters")
    .required("Please enter your First Name"),
  lastName: Yup.string()
    .min(3, "Last Name should includes 3 characters")
    .required("Please enter your last name"),
  email: Yup.string()
    .email("Invalid Email")
    .test('is-lowercase', 'Email should be lowercase', function(value:any) {
      return value === value.toLowerCase();
    })
    .required("Please enter your Email"),
  mobileNumber: Yup.string()
    .matches(/^[0-9]+$/, "Should be only digits")
    .min(10, "Short Number, 10 digit Required")
    .nullable()
    .required("Please enter your Mobile Number"),
  desiredLevelOfStudy: Yup.string().required(
    "Please select desired Level of Study"
  ),
  specialization: Yup.string().required(
    "Please select your Specialization"
  ),
  countryPreference: Yup.string().required(
    "Please select your Country Preference"
  ),
  admissionYear: Yup.string().required("Please select your Admission Year"),
  intake: Yup.string().required("Please select Intake"),
  howDidYouHear: Yup.string().required("Please select the Option"),

  universityList: Yup.string().when("howDidYouHear", {
    is: (howDidYouHear: any) =>
      howDidYouHear === "My School/University told me",
    then: () => Yup.string().required("Please select your University/School"),
    otherwise: () => Yup.string().notRequired(),
  }),

  universityName: Yup.string().when("universityList", {
    is: (universityList: any) => universityList === "Others",
    then: () =>
      Yup.string().required("Please enter your University/School Name"),
    otherwise: () => Yup.string().notRequired(),
  }),
});

export const UniversityLoginSchema = Yup.object().shape({
  username: Yup.string().required("Please enter your Username"),
  password: Yup.string().required("Please enter your Password"),
});

export const AddDelegateSchema = Yup.object().shape({
  firstname: Yup.string().required("Please enter your First name"),
  lastname: Yup.string().required("Please enter your Last name"),
  email: Yup.string()
    .email("Invalid email")
    .required("Please enter your Email"),
  mobile: Yup.string()
    .matches(/^[0-9]+$/, "Should be only digits")
    .min(10, "Should be at least 10 digits")
    .nullable()
    .required("Please enter your Mobile Number"),
  designation: Yup.string().required("Please enter your Designation"),
  department: Yup.string().required("Please enter your Department"),
});

export const EditDelegateSchema = Yup.object().shape({
  firstname: Yup.string().required("Please enter your First name"),
  lastname: Yup.string().required("Please enter your Last name"),
  email: Yup.string()
    .email("Invalid Email")
    .required("Please enter your Email"),
  mobile: Yup.string()
    .matches(/^[0-9]+$/, "Should be only digits")
    .min(10, "Should be at least 10 digits")
    .nullable()
    .required("Please enter your Mobile Number"),
  designation: Yup.string().required("Please enter your Designation"),
  department: Yup.string().required("Please enter your Department"),
});

export const CountryDeskLoginSchema = Yup.object().shape({
  email: Yup.string()
    // .email("Invalid Email")
    .required("Please enter your Email or Username"),
  password: Yup.string().required("Please enter your Password"),
});

export const FastTrackStudentSchema = Yup.object().shape({
  lastAcademicQualification: Yup.string().required(
    "Please Select the Last Academic Qualification"
  ),
  board: Yup.string().notRequired(),
  scoreType: Yup.string().required("Please select the Score Type"),
  scoreAchieved: Yup.string().when(["scoreType", "board"], {
    is: (scoreType: any, board: any) => {
      if (scoreType === "8") {
        return scoreType === "8";
      }
      if (scoreType === "9") {
        return scoreType === "9";
      }
      if (scoreType === "6") {
        return scoreType === "6";
      }
      if (board === "1") {
        return board === "1";
      }
      if (board === "3") {
        return board === "3";
      }
    },
    then: () => Yup.string().required("Please select your Achieved Score"),
  }),
  percentage: Yup.number().when(["scoreType", "board"], {
    is: (scoreType: any, board: any) => {
      if (scoreType === "5") {
        return scoreType === "5";
      }
      if (board === "2") {
        return board === "2";
      }
    },
    then: () =>
      Yup.number()
        .typeError("Please Enter a Valid Percentage")
        .required("Please Enter your Percentage")
        .min(40, "Percentage value should be in between 40 and 100")
        .max(100, "Percentage value should be in between 40 and 100"),
  }),
  haveAppliedToUniversity: Yup.string().required(
    "Please select applied university options"
  ),
});

export const ForgotSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid Email")
    .required("Please enter your Email"),
});
