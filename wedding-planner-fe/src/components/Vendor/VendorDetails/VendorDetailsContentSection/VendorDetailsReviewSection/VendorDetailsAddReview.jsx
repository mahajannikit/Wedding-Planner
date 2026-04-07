import { useFormik } from "formik";
import * as Yup from "yup";
import { Paper, Typography, Button, Stack, Box } from "@mui/material";
import {
  SentimentDissatisfied,
  SentimentSatisfied,
  SentimentSatisfiedAlt,
  SentimentVeryDissatisfied,
  SentimentVerySatisfied,
} from "@mui/icons-material";
import QuillEditor from "@src/components/Global/QuillEditor/QuillEditor";

import { StyledRating, styles } from "./vendorDetailsReviews.styles";

const validationSchema = Yup.object({
  reviewStar: Yup.number()
    .required("Don't leave us empty, please add a star")
    .min(1, "Rating must be at least 1")
    .max(5, "Rating cannot be more than 5"),
  reviewComment: Yup.string().required(
    "Can you please add few words, it will be helpful for us to improve our service"
  ),
});

const customIcons = {
  1: {
    icon: <SentimentVeryDissatisfied color="error" />,
    label: "Very Dissatisfied",
  },
  2: {
    icon: <SentimentDissatisfied color="error" />,
    label: "Dissatisfied",
  },
  3: {
    icon: <SentimentSatisfied color="warning" />,
    label: "Neutral",
  },
  4: {
    icon: <SentimentSatisfiedAlt color="success" />,
    label: "Satisfied",
  },
  5: {
    icon: <SentimentVerySatisfied color="success" />,
    label: "Very Satisfied",
  },
};

function IconContainer(props) {
  const { value, ...other } = props;
  return <span {...other}>{customIcons[value].icon}</span>;
}

function AddReview({ handleClose, handleSave }) {
  const formik = useFormik({
    initialValues: {
      reviewStar: "", // Initial value as empty string to represent no selection
      reviewComment: "",
    },
    validationSchema,
    onSubmit: () => {},
  });

  const handleReviewChange = (html) => {
    formik.setFieldValue("reviewComment", html);
  };

  const saveButtonHandler = (e) => {
    e.stopPropagation();
    e.preventDefault(); // Prevent default form submission behavior

    formik.setTouched(
      {
        reviewComment: true,
        reviewStar: true,
      },
      false
    );

    formik.validateForm().then((errors) => {
      if (formik.isValid && Object.keys(errors).length === 0) {
        handleSave(formik.values);
      }
    });
  };

  return (
    <Paper elevation={2} css={styles.addReviewWrapper}>
      <Stack direction="column" spacing={2}>
        <Box>
          <Typography variant="p5" gutterBottom>
            Satisfied with our service? We&apos;d appreciate your feedback!
          </Typography>

          <StyledRating
            name="highlight-selected-only"
            defaultValue={2}
            IconContainerComponent={IconContainer}
            getLabelText={(value) => customIcons[value].label}
            highlightSelectedOnly
            onChange={(event, newValue) => {
              formik.setFieldValue("reviewStar", newValue);
            }}
          />
          {formik.touched.reviewStar && Boolean(formik.errors.reviewStar) && (
            <Typography variant="p6" color="error">
              {formik.errors.reviewStar}
            </Typography>
          )}
        </Box>

        {/* Quill Editor for Review Message */}
        <Box>
          <QuillEditor
            editorHtml={formik.values.reviewComment}
            handleChange={handleReviewChange}
            placeholder="Can you spare a few words about your experience with us?"
            showImagesAndVideosOpt={false}
          />
          {formik.touched.reviewComment && Boolean(formik.errors.reviewComment) && (
            <Typography variant="p6" color="error" mt={1}>
              {formik.errors.reviewComment}
            </Typography>
          )}
        </Box>

        {/* Cancel and Save Buttons */}
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button size="small" variant="outlined" color="error" onClick={handleClose}>
            Cancel
          </Button>
          <Button size="small" variant="contained" color="primary" onClick={saveButtonHandler}>
            Save
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

export default AddReview;
