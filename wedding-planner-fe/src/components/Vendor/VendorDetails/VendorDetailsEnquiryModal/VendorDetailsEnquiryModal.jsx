import { Call, Mail } from "@mui/icons-material";
import { Box, Button, Link, MenuItem, Stack, TextField } from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { QUERY_TYPE } from "@src/lib/constants/modalType.constants";
import { selectUserData } from "@src/store/slices/auth.slice";
import { useFormik } from "formik";
import moment from "moment";
import { useSelector } from "react-redux";
import * as Yup from "yup";
import { extractServiceName, mapAnswersToQuestions } from "@src/utils/commonFn";
import ErrorService from "@src/services/errorService";
import { DesktopDateTimePicker } from "@mui/x-date-pickers";
import { sendVerificationEmail } from "@src/services/api/users.service";

import { useRaiseQuery } from "@src/services/api/query.service";
import Loading from "@src/components/Global/Loading/Loading";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";
import { useMemo } from "react";
import { styles } from "./vendorDetailsEnquiryModal.styles";

const phoneNumberRegex = /^[6-9]\d{9}$/;
// const emailRegex =
//   /^(([^<>()\\[\]\\.,;:\s@"]+(\.[^<>()\\[\]\\.,;:\s@"]+)*)|(".+"))@(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,})$/;

const createValidationSchema = (modalType) => {
  let formValidation = {};

  if (modalType === QUERY_TYPE.CALL_CHAT) {
    formValidation = {
      communicationPreference: Yup.string().required("Please Select any communication preference"),
      email: Yup.string().email("Invalid email format").required("Email is required"),
      number: Yup.string()
        .required("Phone number is required")
        .matches(phoneNumberRegex, "Invalid phone number"),
      message: Yup.string(),
    };
  } else if (modalType === QUERY_TYPE.BOOKING) {
    formValidation = {
      email: Yup.string().email("Invalid email format").required("Email is required"),
      number: Yup.string()
        .required("Phone number is required")
        .matches(phoneNumberRegex, "Invalid phone number"),
      serviceType: Yup.string().required("Please specify the service"),
      eventDateTime: Yup.date().required("Event date and time are required"),
      message: Yup.string().required("Message is required"),
    };
  }
  return Yup.object(formValidation);
};

function VendorDetailsEnquiryModal({
  vendorData,
  enquiryModalType,
  handleModalClose,
  isLoading,
  handleCallChatModal,
}) {
  const { mutateAsync: raiseQuery, isPending: raiseQueryLoading } = useRaiseQuery();
  const validationSchema = createValidationSchema(enquiryModalType);
  const user = useSelector(selectUserData);
  const formik = useFormik({
    initialValues: {
      name: user ? `${user?.firstName} ${user?.lastName}` : "",
      email: user?.email || "",
      number: user?.phoneNumber || "",
      communicationPreference: "",
      serviceType: "",
      eventDateTime: moment(),
      message:
        enquiryModalType === QUERY_TYPE.BOOKING
          ? "Enter any preferences or details that will help us prepare for your booking..."
          : (enquiryModalType === QUERY_TYPE.CALL_CHAT && "This vendor want you contact you") || "",
    },
    validationSchema,
    onSubmit: () => {},
  });

  const queWithAns = mapAnswersToQuestions(vendorData?.questionsData, vendorData?.additionalQA);
  const servicesName = useMemo(() => {
    const subServiceQue = queWithAns
      .filter((question) => question.questionCategory === QUESTION_CATEGORY.SUB_SERVICES)
      .filter((item) => item?.answer !== "");

    return subServiceQue || [];
  }, [queWithAns]);
  if (servicesName.length === 0) {
    const mainService = queWithAns.filter((question) =>
      question?.questionLabel?.includes("name of your most frequently booked service")
    );
    servicesName.push(...mainService);
  }
  const getModalTitle = () => {
    if (enquiryModalType === QUERY_TYPE.CALL_CHAT) {
      return "Get in Touch";
    }
    if (enquiryModalType === QUERY_TYPE.BOOKING) {
      return "Book Your Appointment";
    }

    return "";
  };

  const handleClose = () => {
    if (!isLoading && !raiseQueryLoading) {
      formik.resetForm();
      handleModalClose();
    }
  };

  const handleSave = (e) => {
    e.stopPropagation();
    e.preventDefault(); // Prevent default form submission behavior

    formik.setTouched(
      {
        name: true,
        email: true,
        number: true,
        communicationPreference: true,
        serviceType: true,
        eventDateTime: true,
        message: true,
      },
      false
    );

    formik.validateForm().then(async (errors) => {
      if (formik.isValid && Object.keys(errors).length === 0) {
        if (user) {
          if (!user.isVerified) {
            ErrorService.sendErrorMessage("Please verify your email first");
          } else {
            const payload = {
              queryType: enquiryModalType,
              queryData: {
                message: formik.values.message,
                eventDateTime: formik.values.eventDateTime,
                serviceType: formik.values.serviceType,
              },
              userInfo: {
                userId: user?._id,
                email: formik.values.email,
                userName: formik.values.name,
                communicationPreference: formik.values.communicationPreference || "email",
                phoneNumber: `91${formik.values.number}`,
              },
              vendorInfo: vendorData?._id,
            };
            await raiseQuery(payload);

            handleClose();
          }
        } else {
          const payload = {
            queryType: enquiryModalType,
            queryData: {
              message:
                enquiryModalType === QUERY_TYPE.BOOKING
                  ? formik.values.message
                  : "This user wants to Contact you, please look into it.",
              eventDateTime: formik.values.eventDateTime,
              serviceType: formik.values.serviceType,
            },
            userInfo: {
              email: formik.values.email,
              userName: formik.values.name,
              communicationPreference: formik.values.communicationPreference || "email",
              phoneNumber: `91${formik.values.number}`,
            },
            vendorInfo: vendorData?._id,
          };
          const response = await raiseQuery(payload);
          if (response?.code && response?.result?.queryType === QUERY_TYPE.CALL_CHAT) {
            handleCallChatModal();
          }
          handleClose();
        }
      }
    });
  };

  const verifyEmailHandler = async () => {
    await sendVerificationEmail();
  };

  return (
    <StyledModal
      modalTitle={getModalTitle()}
      open={Boolean(enquiryModalType)}
      handleClose={handleClose}
      hideCta
      icon={
        enquiryModalType === QUERY_TYPE.BOOKING ? (
          <Mail color="primary" fontSize="small" />
        ) : (
          (enquiryModalType === QUERY_TYPE.CALL_CHAT && (
            <Call color="primary" fontSize="small" />
          )) ||
          null
        )
      }
      headingProps={{
        variant: "h4",
      }}
    >
      <Stack spacing={2}>
        <StyledPara opacity="0.5">
          {enquiryModalType === QUERY_TYPE.CALL_CHAT
            ? `Hello! This is ${vendorData?.businessName}. Please fill out this form, and let us know how we can assist you. `
            : enquiryModalType === QUERY_TYPE.BOOKING &&
              `Greetings from ${vendorData?.businessName}! Please complete this form with your booking details. `}
        </StyledPara>
        <Stack direction="column" spacing={3} px={1}>
          <TextField
            label="Name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
          />
          {enquiryModalType === QUERY_TYPE.BOOKING && (
            <>
              <Box>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                />
                {user && !user?.isVerified && (
                  <StyledPara variant="p6" pl={2} pt={1}>
                    Email is not verified,{" "}
                    <Link href="/" component="button" onClick={verifyEmailHandler}>
                      Please Verify
                    </Link>
                  </StyledPara>
                )}
              </Box>

              <Stack direction="row" spacing={1}>
                <TextField
                  sx={{ flex: 0.3 }}
                  disabled
                  value="+91"
                  fullWidth
                  select
                  label="Country Code"
                >
                  <MenuItem value="+91">India (+91)</MenuItem>
                </TextField>

                <TextField
                  sx={{ flex: 1 }}
                  label="Number"
                  name="number"
                  type="number"
                  value={formik.values.number}
                  onChange={(e) => {
                    if (e.target.value.length <= 10) {
                      formik.setFieldValue("number", e.target.value);
                    }
                  }}
                  onBlur={formik.handleBlur}
                  error={formik.touched.number && Boolean(formik.errors.number)}
                  helperText={formik.touched.number && formik.errors.number}
                />
              </Stack>
              <TextField
                fullWidth
                select
                label="Which Service"
                name="serviceType"
                value={formik.values.serviceType}
                onChange={formik.handleChange}
                helperText={formik.touched.serviceType && formik.errors.serviceType}
                error={formik.touched.serviceType && Boolean(formik.errors.serviceType)}
              >
                {servicesName?.map((item) => {
                  if (item.questionLabel.includes("price")) {
                    return (
                      <MenuItem key={item.id} value={extractServiceName(item?.questionLabel)}>
                        {extractServiceName(item?.questionLabel)}
                      </MenuItem>
                    );
                  }
                  return (
                    <MenuItem key={item.id} value={item?.answer}>
                      {item?.answer}
                    </MenuItem>
                  );
                })}
              </TextField>
              <DesktopDateTimePicker
                minDate={moment()}
                label="Event Date and Time"
                inputFormat="MM/dd/yyyy"
                value={formik.values.eventDateTime}
                onChange={(value) => {
                  formik.setFieldValue("eventDateTime", value);
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </>
          )}
          {enquiryModalType === QUERY_TYPE.CALL_CHAT && (
            <>
              <TextField
                fullWidth
                select
                label="Communication Preference"
                name="communicationPreference"
                value={formik.values.communicationPreference}
                onChange={formik.handleChange}
                helperText={
                  formik.touched.communicationPreference && formik.errors.communicationPreference
                }
                error={
                  formik.touched.communicationPreference &&
                  Boolean(formik.errors.communicationPreference)
                }
              >
                <MenuItem value="email">Email</MenuItem>
                <MenuItem value="number">Number</MenuItem>
              </TextField>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
              <Stack direction="row" spacing={1}>
                <TextField sx={{ flex: 0.3 }} value="+91" fullWidth select label="Country Code">
                  <MenuItem value="+91">India (+91)</MenuItem>
                </TextField>

                <TextField
                  sx={{ flex: 1 }}
                  label="Number"
                  name="number"
                  value={formik.values.number}
                  onChange={(e) => {
                    if (e.target.value.length <= 10) {
                      formik.setFieldValue("number", e.target.value);
                    }
                  }}
                  onBlur={formik.handleBlur}
                  error={formik.touched.number && Boolean(formik.errors.number)}
                  helperText={formik.touched.number && formik.errors.number}
                  // disabled={formik.values.number}
                />
              </Stack>
            </>
          )}
          {enquiryModalType === QUERY_TYPE.BOOKING && (
            <TextField
              label="Message"
              name="message"
              multiline
              rows={4}
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.message && Boolean(formik.errors.message)}
              helperText={formik.touched.message && formik.errors.message}
              css={styles.messageField}
            />
          )}
        </Stack>
        <Stack direction="row" justifyContent="space-between">
          <Button variant="outlined" onClick={handleClose}>
            Close
          </Button>
          <Button variant="contained" onClick={handleSave}>
            Submit
          </Button>
        </Stack>
      </Stack>

      <Loading isOpen={raiseQueryLoading} />
    </StyledModal>
  );
}

export default VendorDetailsEnquiryModal;
