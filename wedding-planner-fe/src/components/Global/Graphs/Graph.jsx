import dynamic from "next/dynamic";
import { styled } from "@mui/material/styles";

const ApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => null,
});

const Graph = styled(ApexChart)``;

export default Graph;
