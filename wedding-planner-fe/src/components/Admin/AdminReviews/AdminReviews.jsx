import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { useState } from "react";
import { useError } from "@src/hooks/useError";
import { useDeleteReview, useGetAllReviews } from "@src/services/api/reviews.services";
import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AdminReviewDetailModal from "./AdminReviewDetailModal";

const initialPaginationModel = {
  page: 0,
  pageSize: 10,
};

function AdminReviewsPage({ reviews, totalCount, error }) {
  useError(error);
  const columns = [
    { field: "_id", headerName: "ID", flex: 0, fontWeight: "bold" },
    {
      field: "user",
      headerName: "User",
      valueGetter: (params) =>
        params?.row?.user[0]
          ? `${params?.row?.user[0].firstName} ${params?.row?.user[0].lastName}`
          : "",
    },
    {
      field: "vendor",
      headerName: "Vendor",
      valueGetter: (params) =>
        (params?.row?.vendor[0] && params?.row?.vendor[0].businessName) || "",
    },
    { field: "reviewStar", headerName: "Review Stars" },
    { field: "reviewComment", headerName: "Review Comment", flex: 1, parseHTML: true },
    {
      field: "action",
      headerName: "Actions",
      action: true,
      hideEdit: true,
      isToggleDelete: true,
      valueGetter: (params) => params.row.activeStatus,
    },
  ];

  const [paginationModel, setPaginationModel] = useState(initialPaginationModel);
  const [reviewsIdToDelete, setReviewIdToDelete] = useState(null);
  const [reviewsDetailData, setReviewDetailData] = useState(null);
  const [reviewVendorName, setReviewVendorName] = useState("");
  const { data: allReviewsData, isFetching: allReviewLoading } = useGetAllReviews(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      searchTerm: reviewVendorName,
    },
    {
      data: reviews,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: deleteReview, isPending: deleteReviewLoading } = useDeleteReview();

  const handleCloseConfirmDeleteModal = () => {
    setReviewIdToDelete(null);
  };

  const handleDelete = async (id, isActive) => {
    if (isActive) {
      setReviewIdToDelete(id);
    } else {
      await deleteReview({ reviewId: id, toggle: !isActive });
    }
  };

  const deleteSubmitHandler = async () => {
    await deleteReview({ reviewId: reviewsIdToDelete, toggle: false });
    handleCloseConfirmDeleteModal();
  };

  const handleRowClick = (rowClickedData) => {
    setReviewDetailData(rowClickedData.row || null);
  };

  const handleEnquiryDetailModalClose = () => {
    setReviewDetailData(null);
  };
  const searchByVendorName = (name) => {
    setReviewVendorName(name);
  };
  return (
    <CommonLayout
      title="Reviews"
      searchPlaceholder="Search reviews"
      searchHandler={searchByVendorName}
      apiEndPoint="review/get-all-reviews"
    >
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!reviewsIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteReviewLoading}
      />
      {reviewsDetailData && (
        <AdminReviewDetailModal
          reviewData={reviewsDetailData}
          modalTitle="Review Details"
          isOpen={Boolean(reviewsDetailData)}
          handleModalClose={handleEnquiryDetailModalClose}
          handleDeleteReview={handleDelete}
          isLoading={deleteReviewLoading}
        />
      )}
      <StyledDataGrid
        rows={allReviewsData?.data || []}
        columns={columns}
        handleDelete={handleDelete}
        onRowClick={handleRowClick}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allReviewsData?.totalCount || 0}
        loading={allReviewLoading}
        paginationMode="server"
      />
    </CommonLayout>
  );
}

export default AdminReviewsPage;
