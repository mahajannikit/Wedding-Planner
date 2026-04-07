import { COLORS } from "@src/lib/constants/colors";

export const useVendorLineGraphData = (graphData) => {
  const dayOptions = {
    chart: {
      id: "day-data",
      toolbar: {
        show: false,
      },
    },
    colors: [COLORS.GLOBAL.PRIMARY1],
    xaxis: {
      categories: graphData?.map((item) => item.date),
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
  };

  const monthOptions = {
    chart: {
      id: "month-data",
      toolbar: {
        show: false,
      },
    },
    colors: [COLORS.GLOBAL.PRIMARY1],
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
  };

  const dataSeries = [
    {
      name: "Page Views",
      data: graphData?.map((item) => item.totalViews),
    },
  ];

  return {
    dayOptions,
    monthOptions,
    dataSeries,
  };
};

export const useProfileCompleteGraphData = () => {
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
    colors: ["#20E647"],
    labels: ["Completion"],
  };
  return chartOptions;
};
