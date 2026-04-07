import * as material from "@mui/material";
import IosShareIcon from "@mui/icons-material/IosShare";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { getAllData } from "@src/services/api/assets.service";

// Utility function to flatten the data
const flattenData = (data) =>
  data.map((item) => {
    // Flatten arrays within each item
    const flattenedItem = {
      ...item,
      state: item.state?.map((state) => state.name).join(", ") || "N/A",
      city: item.city?.map((city) => city.name).join(", ") || "N/A",
      category: item.categoryData?.map((cat) => cat.categoryName).join(", ") || "N/A", // Extract categoryName
      subCategory:
        item.categoryData
          ?.flatMap((cat) => cat.subCategory?.map((subCat) => subCat.subCategoryName) || [])
          .join(", ") || "N/A", // Extract subCategoryName
      portfolio: item.portfolio?.length || 0, // For example, just counting items in the portfolio
      reviewCount: item.reviews?.length || 0, // Count the number of reviews
      reviews: item.reviews?.map((review) => review.reviewComment).join(" | ") || "No Reviews", // Concatenate review comments
      // Add other fields as necessary
    };
    return flattenedItem;
  });

export default function ExportAllButton({ apiEndPoint, methodType }) {
  const exportData = async () => {
    const response = await getAllData({ apiEndPoint, methodType });
    const { data } = response;

    // Flatten the data before converting to sheet
    const flattenedData = flattenData(data);
    const worksheet = XLSX.utils.json_to_sheet(flattenedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");

    // Create a buffer and download
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheets.sheet;charset=UTF-8",
    });
    saveAs(blob, "exported_data.xlsx");
  };

  return (
    <material.Button
      startIcon={<IosShareIcon />}
      size="small"
      variant="outlined"
      onClick={exportData}
    >
      Export All
    </material.Button>
  );
}
