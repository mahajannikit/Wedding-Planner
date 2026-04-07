/* eslint-disable func-names */
/* eslint-disable indent */
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  TextField,
  Autocomplete,
  MenuItem,
  Button,
  Stack,
  IconButton,
  Divider,
  Chip,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import Loading from "@src/components/Global/Loading/Loading";
import { selectVendorCategories } from "@src/store/slices/siteGlobals";
import ErrorService from "@src/services/errorService";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { Delete } from "@mui/icons-material";
import InfiniteAutocomplete from "@src/components/Global/InfiniteAutoComplete/InfiniteAutoComplete";
import { getAllQuestions } from "@src/services/api/question.service";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";

import { capitalize, extractSubCategoryFromCategory } from "@src/utils/commonFn";
import StyledModal from "../Modal/Modal";
import { shouldDisableField } from "../AdminQuestions/AdminQuestions";

// Custom method to check if there is text inside square brackets
Yup.addMethod(Yup.string, "hasTextInsideBrackets", function (message) {
  return this.test("hasTextInsideBrackets", message, function (value) {
    const { path, createError } = this;
    const regex = /\[(.*?)\]/;
    const match = value.match(regex);
    if (match && match[1].trim()) {
      return true;
    }
    return createError({ path, message });
  });
});

const createValidationSchema = (forFilters = false) => {
  const questionValidationSchema = {
    vendorCategoriesIds: Yup.array()
      .of(Yup.string())
      .min(1, "At least one subcategory is required"),
    label: Yup.string()
      .required("Label is required")
      .when("questionCategory", {
        is: QUESTION_CATEGORY.SUB_SERVICES || QUESTION_CATEGORY.OTHERS,
        then: (schema) => schema.hasTextInsideBrackets("Text inside square brackets is required"),
        otherwise: (schema) => schema,
      }),
    questionCategory: Yup.string().required("Question category is required"),
    type: Yup.string().required("Type is required"),
    options: Yup.array().when("type", {
      is: (val) => val === "radio" || val === "checkbox",
      then: () =>
        Yup.array().min(1, "At least one option is required").required("Options are required"),
      otherwise: () => Yup.array().notRequired(),
    }),
  };

  questionValidationSchema.range = Yup.object().when("type", {
    is: "range",
    then: () =>
      Yup.object({
        min: Yup.number().required("Min value is required").min(0, "Min value must be at least 0"),
        max: Yup.number()
          .required("Max value is required")
          .moreThan(Yup.ref("min"), "Max must be greater than min"),
      }),
    otherwise: () =>
      Yup.object({
        min: Yup.number().notRequired(),
        max: Yup.number().notRequired(),
      }),
  });
  if (forFilters) {
    questionValidationSchema.questionId = Yup.string().required("Question Id is required");
    questionValidationSchema.questionCategory = Yup.string();
  }

  return Yup.object(questionValidationSchema);
};

function AdminFilterQuestionModal({
  questionsData = {},
  initialData,
  modalTitle,
  isOpen,
  handleModalClose,
  submitDataToParentHandler,
  isLoading,
  forFilters = false,
}) {
  const [optionsList, setOptionsList] = useState(() => initialData?.options || []);
  const [inputValue, setInputValue] = useState("");

  const vendorCategories = extractSubCategoryFromCategory(useSelector(selectVendorCategories));

  const { categories } = useMemo(
    () => ({
      categories: vendorCategories?.map((item) => ({
        label: item.categoryName || item.subCategoryName,
        id: item._id,
      })),
    }),
    [vendorCategories]
  );

  const formik = useFormik({
    initialValues: {
      vendorCategoriesIds: initialData?.vendorCategoriesIds || [],
      label: initialData?.label || "",
      type: initialData?.type || "",
      options: initialData?.options || "",
      range: {
        min: initialData?.range?.min || "",
        max: initialData?.range?.max || "",
      },
      ...(!forFilters ? { questionCategory: initialData?.questionCategory || "" } : {}),
      ...(forFilters
        ? {
            questionId: initialData?.questionId,
            isPrimary: initialData?.isPrimary || false,
          }
        : {}),
    },
    validationSchema: createValidationSchema(forFilters),
    onSubmit: () => {},
  });

  const allCategoriesWithSelectAll = useMemo(
    () => [{ id: "all", label: "Select All" }, ...categories],
    [categories]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        const response = await submitDataToParentHandler(formik.values);
        if (response) {
          formik.resetForm();
          handleModalClose();
        }
      }
    });
  };

  const handleAddOption = () => {
    if (inputValue && !optionsList.some((option) => option.label === inputValue)) {
      const newOptionsList = [
        ...optionsList,
        {
          label: inputValue,
          value: inputValue.toLowerCase(),
          _id: Date.now(),
        },
      ]; // Add an id for key and deletion
      setOptionsList(newOptionsList);
      formik.setFieldValue(
        "options",
        newOptionsList?.map((opt) => ({
          label: opt.label,
          value: opt.value,
        }))
      ); // Store only labels in formik for simplicity
      setInputValue("");
    } else {
      ErrorService.sendWarnMessage("Same name option cannot be added again, please change name");
    }
  };

  const handleDeleteOption = (id) => {
    const newOptionsList = optionsList.filter((option) => option._id !== id);
    setOptionsList(newOptionsList);
    formik.setFieldValue(
      "options",
      newOptionsList.map((option) => ({
        label: option.label,
        value: option.value,
      }))
    );
  };

  const handleSelectAll = (selectAllSelected) => {
    if (selectAllSelected) {
      formik.setFieldValue(
        "vendorCategoriesIds",
        categories.map((cat) => cat.id)
      );
    } else {
      formik.setFieldValue("vendorCategoriesIds", []);
    }
  };

  const handleCategoriesChange = (event, value) => {
    const selectAllOption = value.find((v) => v.id === "all");
    if (selectAllOption) {
      const allSelected = value.length === allCategoriesWithSelectAll.length;
      handleSelectAll(!allSelected);
    } else {
      formik.setFieldValue(
        "vendorCategoriesIds",
        value.map((item) => item.id)
      );
    }
  };

  const dataFetchFn = (pageParam, searchTerm) =>
    getAllQuestions({
      page: pageParam,
      limit: 10,
      searchTerm,
    });

  const handleQuestionAutoComplete = (event, value) => {
    formik.setFieldValue("questionId", value?._id ?? "");
  };

  const questionsAutoCompleteValueGetter = (data) =>
    data.find((que) => que._id === formik.values.questionId) || null;

  return (
    <StyledModal
      modalTitle={modalTitle}
      open={isOpen}
      handleClose={() => {
        if (!isLoading) {
          formik.resetForm();
          handleModalClose();
        }
      }}
      handleSubmit={handleSubmit}
    >
      <Stack direction="column" rowGap={2} p={1}>
        {forFilters && initialData?.isPrimary && (
          <StyledPara>
            Note: please do not change the associated question of this filter as it is a primary
            filter and may produce unwanted results in application.
          </StyledPara>
        )}

        <Autocomplete
          multiple
          options={allCategoriesWithSelectAll}
          getOptionLabel={(option) => capitalize(option.label)}
          onChange={handleCategoriesChange}
          value={categories.filter((sc) => formik.values.vendorCategoriesIds.includes(sc.id))}
          onBlur={() => formik.setFieldTouched("vendorCategoriesIds", true)}
          renderTags={(value, getTagProps) =>
            value.length > 4
              ? [
                  <Chip key={value[0].id} label={value[0].label} {...getTagProps({ index: 0 })} />,
                  <Chip
                    key="more"
                    label={`+${value.length - 1} more`}
                    {...getTagProps({ index: 1 })}
                  />,
                ]
              : value.map((option, index) => (
                  <Chip key={option.id} label={option.label} {...getTagProps({ index })} />
                ))
          }
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              id="vendorCategoriesIds"
              name="vendorCategoriesIds"
              label="Select Vendor Categories"
              error={
                formik.touched.vendorCategoriesIds && Boolean(formik.errors.vendorCategoriesIds)
              }
              helperText={formik.touched.vendorCategoriesIds && formik.errors.vendorCategoriesIds}
            />
          )}
          isOptionEqualToValue={(option, value) => option.id === value.id}
        />
        {forFilters && (
          <InfiniteAutocomplete
            queryKey="questions"
            initialData={{
              pages: [
                {
                  data: questionsData?.data || [],
                  totalCount: questionsData?.totalCount || 0,
                },
              ],
              pageParams: [undefined],
            }}
            fetchDataFunction={dataFetchFn}
            dataNameKey="questionLabel"
            label="Select Associated Question"
            handleChange={handleQuestionAutoComplete}
            valueGetter={questionsAutoCompleteValueGetter}
            handleBlur={() => formik.setFieldTouched("questionId", true)}
            error={formik.touched.questionId && formik.errors.questionId}
          />
        )}
        {!forFilters && (
          <TextField
            disabled={shouldDisableField(initialData?.questionCategory)}
            select
            labelId="questionCategory"
            id="questionCategory"
            name="questionCategory"
            value={formik.values.questionCategory}
            label="Question Category"
            onBlur={formik.handleBlur}
            onChange={(e) => {
              formik.setFieldValue("questionCategory", e.target.value);
            }}
            error={formik.touched.type && Boolean(formik.errors.type)}
            helperText={formik.touched.type && formik.errors.type}
          >
            <MenuItem value={QUESTION_CATEGORY.MAIN_SERVICES}>Main Services</MenuItem>
            <MenuItem value={QUESTION_CATEGORY.SUB_SERVICES}>Sub Services</MenuItem>
            <MenuItem value={QUESTION_CATEGORY.OTHERS}>Others</MenuItem>
          </TextField>
        )}
        <TextField
          disabled={shouldDisableField(initialData?.questionCategory)}
          fullWidth
          id="label"
          name="label"
          label="Label"
          value={formik.values.label}
          onChange={(e) => {
            formik.setFieldValue("label", e.target.value.toLowerCase());
          }}
          error={formik.touched.label && Boolean(formik.errors.label)}
          helperText={
            (formik.touched.label && formik.errors.label) ||
            (formik.values.questionCategory === QUESTION_CATEGORY.SUB_SERVICES &&
              "Please only mention the service name like this [sub service name]") ||
            (formik.values.questionCategory === QUESTION_CATEGORY.OTHERS &&
              "Please write the main term that will be visible to the end user in square brackets. For example: “What is your [travel cost]?")
          }
        />
        <TextField
          disabled={shouldDisableField(initialData?.questionCategory)}
          select
          labelId="type"
          id="type"
          name="type"
          value={formik.values.type}
          label="Answer Type"
          onBlur={formik.handleBlur}
          onChange={(e) => {
            formik.setFieldValue("type", e.target.value);
            formik.setFieldValue("options", []);
            setOptionsList([]);
          }}
          error={formik.touched.type && Boolean(formik.errors.type)}
          helperText={formik.touched.type && formik.errors.type}
        >
          {!forFilters && <MenuItem value="text">Text</MenuItem>}
          <MenuItem value="radio">Radio</MenuItem>
          <MenuItem value="checkbox">Checkbox</MenuItem>
          {forFilters && <MenuItem value="range">range</MenuItem>}
        </TextField>
        {forFilters && (
          <FormControlLabel
            sx={{ ml: 0.1 }}
            control={
              <Checkbox
                id="isPrimary"
                name="isPrimary"
                checked={formik.values.isPrimary}
                onChange={(e, isChecked) => {
                  formik.setFieldValue("isPrimary", isChecked);
                }}
              />
            }
            label="Is Primary"
          />
        )}
        {formik.values.type !== "text" && <Divider />}
        {formik.values.type === "radio" || formik.values.type === "checkbox" ? (
          <Stack direction="column" spacing={1}>
            <StyledPara variant="p6">
              Add {formik.values.type} options (note: max 4 options can be added)
            </StyledPara>
            <Stack direction="row" alignItems="center" spacing={2}>
              <TextField
                size="small"
                fullWidth
                label="Option"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={optionsList.length >= 4}
                error={formik.touched.options && Boolean(formik.errors.options)}
                helperText={formik.touched.options && formik.errors.options}
              />
              <Button
                disabled={optionsList.length >= 4}
                variant="outlined"
                size="small"
                onClick={handleAddOption}
              >
                Add
              </Button>
            </Stack>
          </Stack>
        ) : null}

        {(formik.values.type === "radio" || formik.values.type === "checkbox") && (
          <Stack direction="column" spacing={1}>
            <StyledPara variant="p6">Options Preview</StyledPara>
            {optionsList.map((option) => (
              <Stack key={option._id} direction="row" alignItems="center" spacing={1}>
                <FormControlLabel
                  sx={{
                    flex: 1,
                    "& input": {
                      mr: 1,
                    },
                  }}
                  control={
                    <input type={formik.values.type === "radio" ? "radio" : "checkbox"} disabled />
                  }
                  label={option.label}
                />
                <IconButton
                  aria-label="delete"
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteOption(option._id);
                  }}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Stack>
            ))}
          </Stack>
        )}

        {/* Slider min and max input fields */}
        {forFilters && formik.values.type === "range" && (
          <Stack direction="column" spacing={1}>
            <StyledPara variant="p6">Enter min and max values for range</StyledPara>
            <Stack direction="row" spacing={2}>
              <TextField
                fullWidth
                name="min"
                label="Min Value"
                type="number"
                value={formik.values.range.min}
                onChange={(e) => formik.setFieldValue("range.min", e.target.value)}
                error={formik.touched.range?.min && Boolean(formik.errors.range?.min)}
                helperText={formik.touched.range?.min && formik.errors.range?.min}
              />
              <TextField
                fullWidth
                name="max"
                label="Max Value"
                type="number"
                value={formik.values.range.max}
                onChange={(e) => formik.setFieldValue("range.max", e.target.value)}
                error={formik.touched.range?.max && Boolean(formik.errors.range?.max)}
                helperText={formik.touched.range?.max && formik.errors.range?.max}
              />
            </Stack>
          </Stack>
        )}
      </Stack>

      {isOpen && <Loading isOpen={isLoading} />}
    </StyledModal>
  );
}

export default AdminFilterQuestionModal;
