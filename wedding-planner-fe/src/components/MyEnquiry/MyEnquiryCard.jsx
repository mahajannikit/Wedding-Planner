import { Card, CardContent, Stack, Typography } from "@mui/material";
import moment from "moment";
import { ROUTES } from "@src/lib/constants/routes";
import { capitalize } from "@src/utils/commonFn";
import { styles } from "./myEnquiry.styles";
import LabelWithValueBox from "../Global/Mui/LabelWithValueBox";

function MyEnquiryCard({ query }) {
  return (
    <Card css={styles.cardWrapper}>
      <CardContent css={styles.cardContent}>
        <Stack direction="column" rowGap={3}>
          <Stack direction="column" gap={3}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              alignContent="center"
              spacing={{ xs: 2, md: 4 }}
            >
              <Stack spacing={2}>
                <LabelWithValueBox
                  label={query?.queryType === "support" ? "Raised To" : "Vendor Name"}
                  value={
                    // eslint-disable-next-line no-nested-ternary
                    query?.queryType === "support" ? (
                      "7VowsWed Team"
                    ) : query?.queryType === "budgetWedding" ? (
                      query?.budgetWeddingVendorDetails?.map((vendor) => (
                        <Typography
                          key={vendor._id}
                          css={styles.anchorStyle}
                          component="a"
                          href={`${ROUTES.VENDOR.DETAILS}/${vendor?.vendorSlug}`}
                          target="_blank"
                        >
                          {vendor.businessName}
                        </Typography>
                      ))
                    ) : (
                      <Typography
                        css={styles.anchorStyle}
                        component="a"
                        href={`${ROUTES.VENDOR.DETAILS}/${query?.vendorData[0]?.vendorSlug}`}
                        target="_blank"
                      >
                        {query?.vendorData[0]?.businessName}
                      </Typography>
                    )
                  }
                  customWrapperStyles={styles.labelBoxStyles}
                  customHeadingStyles={styles.labelHeaderStyles}
                  customParaStyles={styles.labelParaStyles}
                />
                {query?.queryType !== "support" && (
                  <LabelWithValueBox
                    label="Communication Preference"
                    value={capitalize(query?.userInfo?.communicationPreference)}
                    customWrapperStyles={styles.labelBoxStyles}
                    customHeadingStyles={styles.labelHeaderStyles}
                    customParaStyles={styles.labelParaStyles}
                  />
                )}
                <LabelWithValueBox
                  label="Communication Detail"
                  value={
                    query.userInfo.communicationPreference === "email"
                      ? query.userInfo.email
                      : `+${query?.userInfo?.phoneNumber}`
                  }
                  customWrapperStyles={styles.labelBoxStyles}
                  customHeadingStyles={styles.labelHeaderStyles}
                  customParaStyles={styles.labelParaStyles}
                />
              </Stack>
              <Stack spacing={2}>
                <LabelWithValueBox
                  label="Enquiry Type"
                  value={
                    query?.queryType === "budgetWedding"
                      ? "Budget Wedding"
                      : capitalize(query?.queryType)
                  }
                  customWrapperStyles={styles.labelBoxStyles}
                  customHeadingStyles={styles.labelHeaderStyles}
                  customParaStyles={styles.labelParaStyles}
                />
                <LabelWithValueBox
                  label="Enquiry Status"
                  value={query?.resolvedStatus ? "Resolved" : "Not Resolved"}
                  customWrapperStyles={styles.labelBoxStyles}
                  customHeadingStyles={styles.labelHeaderStyles}
                  customParaStyles={styles.labelParaStyles}
                />
                {query?.queryData?.eventDateTime && (
                  <LabelWithValueBox
                    label="Event Date"
                    value={moment(query?.queryData?.eventDateTime).format("DD-MM-YYYY")}
                    customWrapperStyles={styles.labelBoxStyles}
                    customHeadingStyles={styles.labelHeaderStyles}
                    customParaStyles={styles.labelParaStyles}
                  />
                )}
              </Stack>
            </Stack>

            <LabelWithValueBox
              label="Enquiry Message"
              value={query?.queryData?.message}
              customWrapperStyles={styles.labelBoxStyles}
              customHeadingStyles={styles.labelHeaderStyles}
              customParaStyles={styles.labelParaStyles}
            />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default MyEnquiryCard;
