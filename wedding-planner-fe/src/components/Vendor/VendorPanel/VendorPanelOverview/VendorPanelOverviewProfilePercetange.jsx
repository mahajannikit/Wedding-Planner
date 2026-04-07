import React from "react";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { useSelector } from "react-redux";
import Graph from "@src/components/Global/Graphs/Graph";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledChip from "@src/components/Global/Mui/StyledChip";
import { COLORS } from "@src/lib/constants/colors";
import { selectVendorData } from "@src/store/slices/vendorsData.slice";
import { East } from "@mui/icons-material";
import { selectUserData } from "@src/store/slices/auth.slice";
import { styles } from "./vendorPanelOverview.styles";

function ProfileCompletionCard() {
  const { profileCompletedPercentage } = useSelector(selectVendorData);
  const userData = useSelector(selectUserData);

  const chartOptions = {
    chart: {
      id: "profile-completion",
      type: "radialBar",
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: "70%",
        },
        dataLabels: {
          name: {
            show: false,
          },
          value: {
            fontSize: "22px",
            formatter(val) {
              return `${val}%`;
            },
          },
        },
      },
    },
    colors: [COLORS.GLOBAL.PRIMARY1],
    labels: ["Completion"],
  };

  const series = [profileCompletedPercentage]; // Percentage data for the chart

  return (
    <Card css={styles.cardWrapper}>
      <CardHeader
        title={
          <Typography color="text.secondary" variant="overline">
            Profile Complete
          </Typography>
        }
      />
      <CardContent>
        <Graph options={chartOptions} series={series} type="radialBar" height={200} />
        <Stack direction="row" spacing={1}>
          <Typography variant="h6">Your profile is</Typography>
          <StyledChip
            label={userData?.activeStatus}
            customStyles={styles.tag}
            className={userData?.activeStatus}
          />
        </Stack>

        <StyledPara>Complete your profile to receive more active leads.</StyledPara>
      </CardContent>
      <Divider />
      <CardActions sx={{ justifyContent: "flex-end" }}>
        <Button variant="outlined" endIcon={<East />} size="small">
          See Profile
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProfileCompletionCard;
