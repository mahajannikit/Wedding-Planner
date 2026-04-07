/* eslint-disable no-nested-ternary */
/* eslint-disable indent */
import * as yup from "yup";
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormGroup,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useMemo } from "react";
import { useFormik } from "formik";
import ErrorService from "@src/services/errorService";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";
import { globalStyles } from "@src/theme/Global.styles";
import { selectVendorCategories } from "@src/store/slices/siteGlobals";
import { useSelector } from "react-redux";
import { selectUserData } from "@src/store/slices/auth.slice";
import { extractServiceName } from "@src/utils/commonFn";
import { styles } from "./vendorQuestionForm.styles";
import StyledPara from "../Mui/StyledPara";

// Validation Schema
const questionValidationSchema = yup.object({
  questions: yup.array().of(
    yup.object({
      answer: yup.mixed(),
    })
  ),
  selectedSubServices: yup.array().of(yup.string()),
});

// @Questions Data

function QuestionBox({ isDisabled, questionData, index, handleChange, values, errors = {} }) {
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    const currentAnswers = values.answer || [];
    if (checked) {
      // Add the selected option to the answer array
      const updatedAnswers = [...currentAnswers, value];
      handleChange({ target: { name: `questions[${index}].answer`, value: updatedAnswers } });
    } else {
      // Remove the deselected option from the answer array
      const updatedAnswers = currentAnswers.filter((answer) => answer !== value);
      handleChange({ target: { name: `questions[${index}].answer`, value: updatedAnswers } });
    }
  };

  const renderInput = () => {
    switch (questionData.answerType) {
      case "text":
        return (
          <TextField
            type={
              questionData?.questionLabel?.includes("price") &&
              questionData?.questionCategory === QUESTION_CATEGORY.MAIN_SERVICES
                ? "number"
                : "text"
            }
            disabled={isDisabled}
            name={`questions[${index}].answer`}
            label="Answer"
            value={values?.answer}
            onChange={handleChange}
            error={Boolean(errors?.answer)}
            helperText={errors?.answer}
            InputProps={{
              inputProps: { min: 0 },
            }}
            size="small"
            css={globalStyles.smallTextFieldButton}
          />
        );
      case "radio":
        return (
          <FormControl component="fieldset">
            <RadioGroup
              name={`questions[${index}].answer`}
              value={values?.answer}
              onChange={handleChange}
              error={Boolean(errors?.answer)}
              helperText={errors?.answer}
            >
              {questionData?.options?.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  control={<Radio disabled={isDisabled} />}
                  label={option.label}
                />
              ))}
            </RadioGroup>
          </FormControl>
        );
      case "checkbox":
        return (
          <FormGroup>
            {questionData?.options.map((option) => (
              <FormControlLabel
                key={option.value}
                control={
                  <Checkbox
                    disabled={isDisabled}
                    checked={values?.answer.includes(option.value)}
                    onChange={handleCheckboxChange}
                    value={option.value}
                    name={`questions[${index}].answer`}
                  />
                }
                label={option.label}
              />
            ))}
          </FormGroup>
        );
      case "range":
        return (
          <Stack direction="row" spacing={2}>
            <TextField
              isDisabled={isDisabled}
              fullWidth
              name={`questions[${index}].answer.min`}
              label="Min Value"
              type="number"
              value={values?.answer?.min}
              onChange={handleChange}
              error={Boolean(errors?.answer)}
              helperText={errors?.answer}
            />
            <TextField
              fullWidth
              name={`questions[${index}].answer.max`}
              label="Max Value"
              type="number"
              value={values?.answer?.max}
              onChange={handleChange}
              error={Boolean(errors?.answer)}
              helperText={errors?.answer}
            />
          </Stack>
        );
      default:
        return null;
    }
  };

  return (
    <Stack spacing={1} direction="column">
      <Typography variant="h6" fontWeight={500}>
        {questionData?.questionLabel?.replace(/[\\[\]]/g, "")}
      </Typography>
      {questionData?.questionLabel?.includes("price") &&
        questionData?.questionCategory === QUESTION_CATEGORY.SUB_SERVICES && (
          <StyledPara variant="p6" opacity="0.5">
            Please use this format in case you want to add a suffix with your price like price/day
            or night
          </StyledPara>
        )}
      {renderInput()}
    </Stack>
  );
}

function VendorQuestionsForm({
  isDisabled = false,
  mainQueArr = [],
  subQueArr = [],
  otherQueArr = [],
  handleSaveEdits,
}) {
  const vendorCategories = useSelector(selectVendorCategories);
  const userData = useSelector(selectUserData);

  const { vendorCategoryName } = useMemo(
    () => ({
      vendorCategoryName:
        vendorCategories?.find((item) => item._id === userData?.category)?.categoryName ||
        "Vendor-Category",
    }),
    [userData?.category, vendorCategories]
  );

  const formik = useFormik({
    initialValues: {
      questions: [...mainQueArr, ...subQueArr, ...otherQueArr].map((question) => ({
        ...question,
        answer:
          question.answer ||
          (question.answerType === "checkbox"
            ? []
            : question.answerType === "range"
            ? {
                min: "",
                max: "",
              }
            : ""),
      })),
      selectedSubServices: [...subQueArr]
        .filter((que) => que.answer !== "")
        .map((item) => extractServiceName(item?.questionLabel)),
    },
    validationSchema: questionValidationSchema,
    onSubmit: () => {},
  });

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    formik.submitForm().then(() => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        handleSaveEdits(formik.values);
      }
    });
  };

  const renderQuestionSection = (title, subtitle, questions) => (
    <Stack direction="column" spacing={3}>
      <Box>
        <Typography variant="h5" gutterBottom color="secondary" fontWeight={500}>
          {title}
        </Typography>
        <StyledPara variant="p6" opacity="0.6">
          {subtitle}
        </StyledPara>
      </Box>
      {questions.map((question) => {
        const globalIndex = formik.values.questions.findIndex((q) => q._id === question._id);
        return (
          <React.Fragment key={question._id}>
            <QuestionBox
              isDisabled={isDisabled}
              questionData={question}
              index={globalIndex}
              handleChange={formik.handleChange}
              values={formik.values.questions[globalIndex]}
              errors={formik.errors.questions ? formik.errors.questions[globalIndex] : {}}
            />
            {/* {globalIndex !== formik.values.questions.length - 1 && <Divider />} */}
          </React.Fragment>
        );
      })}
    </Stack>
  );

  const renderSubServiceSelection = () => {
    const subServiceNames = Array.from(
      new Set(subQueArr.map((question) => extractServiceName(question.questionLabel)))
    );

    return (
      <Stack direction="column" spacing={3}>
        <Box>
          <Typography variant="h5" gutterBottom color="secondary" fontWeight={500}>
            What Sub-Services Do You Offer Under Wedding {vendorCategoryName}?
          </Typography>
          <StyledPara variant="p6" opacity="0.6">
            Please select your services from the list below and provide the pricing details for
            each.
          </StyledPara>
        </Box>
        <FormGroup>
          {subServiceNames.map((serviceName) => {
            const filteredQuestions = subQueArr.filter((question) =>
              question.questionLabel.includes(`[${serviceName}]`)
            );

            return (
              <Stack
                direction="column"
                key={serviceName}
                gap={2}
                mb={formik.values.selectedSubServices.includes(serviceName) ? 3 : 0}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      disabled={isDisabled}
                      checked={formik.values.selectedSubServices.includes(serviceName)}
                      onChange={(e) => {
                        const { checked } = e.target;
                        if (checked) {
                          formik.setFieldValue("selectedSubServices", [
                            ...formik.values.selectedSubServices,
                            serviceName,
                          ]);
                        } else {
                          formik.setFieldValue(
                            "selectedSubServices",
                            formik.values.selectedSubServices.filter(
                              (service) => service !== serviceName
                            )
                          );
                        }
                      }}
                    />
                  }
                  label={serviceName}
                  css={styles.label}
                />
                {formik.values.selectedSubServices.includes(serviceName) &&
                  filteredQuestions.map((question) => {
                    const globalIndex = formik.values.questions.findIndex(
                      (q) => q._id === question._id
                    );
                    return (
                      <React.Fragment key={question._id}>
                        <QuestionBox
                          isDisabled={isDisabled}
                          questionData={question}
                          index={globalIndex}
                          handleChange={formik.handleChange}
                          values={formik.values.questions[globalIndex]}
                          errors={
                            formik.errors.questions ? formik.errors.questions[globalIndex] : {}
                          }
                        />
                      </React.Fragment>
                    );
                  })}
              </Stack>
            );
          })}
        </FormGroup>
      </Stack>
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="column" spacing={4}>
        {mainQueArr.length
          ? renderQuestionSection(
              "Vendor Service Details and Pricing Information",
              " Please provide detailed information about your most popular service and its pricing for different durations.",
              mainQueArr
            )
          : null}
        {subQueArr?.length ? <Divider /> : null}
        {subQueArr?.length ? renderSubServiceSelection() : null}
        {otherQueArr?.length ? <Divider /> : null}
        {otherQueArr?.length
          ? renderQuestionSection(
              "Additional Details and Clarifications",
              "Help us understand your services better by answering these questions.",
              otherQueArr
            )
          : null}
        <Stack direction="row" justifyContent="flex-end" pt={2}>
          <Button fullWidth variant="contained" type="submit">
            Save Edits
          </Button>
        </Stack>
      </Stack>
    </form>
  );
}

export default VendorQuestionsForm;
