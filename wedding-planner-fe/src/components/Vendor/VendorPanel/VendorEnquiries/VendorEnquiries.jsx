/* eslint-disable indent */
import DialogBox from "@src/components/Admin/Common/DialogBox/DialogBox";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import QueryDetailModal from "@src/components/Global/Modals/QueryDetailModal";
import { useError } from "@src/hooks/useError";
import { useDeleteQuery, useGetAllQueries, useResolveQuery } from "@src/services/api/query.service";
import { selectUserData } from "@src/store/slices/auth.slice";
import { VendorPanelSectionWrapper } from "@src/theme/Global.styles";
import moment from "moment";
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";

const initialPaginationModel = {
  page: 0,
  pageSize: 10,
};

function VendorEnquiries({
  queries,
  totalCount,
  error,
  noSectionPadding = false,
  searchTerm = "",
}) {
  useError(error);
  const userData = useSelector(selectUserData);
  const getUserName = (rowData) => {
    if (rowData?.userData.length > 0) {
      return `${rowData?.userData[0]?.firstName} ${rowData?.userData[0]?.lastName}`;
    }
    if (rowData.userInfo?.userName) {
      return rowData.userInfo?.userName;
    }
    return "-";
  };
  const columns = useMemo(
    () => [
      { field: "_id", headerName: "ID", flex: 0 },
      {
        field: "userData",
        headerName: "User Name",
        flex: 1,
        valueGetter: (params) => getUserName(params?.row),
      },
      {
        field: "userInfo.phoneNumber",
        headerName: "User Number",
        flex: 1,
        valueGetter: (params) => params?.row?.userInfo?.phoneNumber || "-",
      },
      {
        field: "userInfo.email",
        headerName: "User Email",
        flex: 1,
        valueGetter: (params) => params?.row?.userInfo?.email || "-",
      },
      {
        field: "queryType",
        headerName: "Query Type",
        flex: 1,
      },
      {
        field: "queryData.serviceType",
        headerName: "Requested Service",
        flex: 1,
        valueGetter: (params) => params?.row?.queryData?.serviceType || "-",
      },
      {
        field: "queryData.eventDateTime",
        headerName: "Event Date & Time",
        flex: 1,
        valueGetter: (params) =>
          params?.row?.queryData?.eventDateTime
            ? moment(params?.row?.queryData?.eventDateTime)
                .tz("Asia/Kolkata")
                .format("dddd, MMMM Do YYYY, h:mm:ss a")
            : "",
      },
      {
        field: "createdAt",
        headerName: "Raised At",
        flex: 1,
        valueGetter: (params) =>
          params?.row?.createdAt ? moment(params.row.createdAt).format("Do MMM YYYY") : "-",
      },
      {
        field: "resolvedStatus",
        headerName: "Status",
        valueGetter: (params) => (params.row.resolvedStatus ? "resolved" : "pending"),
        status: true,
      },
      // {
      //   field: "action",
      //   headerName: "Actions",
      //   action: true,
      //   hideEdit: true,
      // },
    ],
    []
  );
  const [paginationModel, setPaginationModel] = useState(initialPaginationModel);
  const [enquiryIdToDelete, setEnquiryIdToDelete] = useState(null);
  const [enquiryDetailData, setEnquiryDetailData] = useState(null);

  const { data: allQueriesData, isFetching: allQueriesLoading } = useGetAllQueries(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      vendorId: userData?._id,
      searchTerm,
    },
    {
      data: queries,
      totalCount,
    }
  );

  const { mutate: deleteQuery, isLoading: deleteQueryLoading } = useDeleteQuery();
  const { mutate: resolveQuery, isLoading: resolveQueryLoading } = useResolveQuery();

  const handleCloseConfirmDeleteModal = () => {
    setEnquiryIdToDelete(null);
  };

  const handleDelete = async (id) => {
    setEnquiryIdToDelete(id);
  };

  const deleteSubmitHandler = async () => {
    await deleteQuery(enquiryIdToDelete);
    handleCloseConfirmDeleteModal();
  };

  const handleRowClick = (rowClickedData) => {
    setEnquiryDetailData(rowClickedData.row || null);
  };

  const handleEnquiryDetailModalClose = () => {
    setEnquiryDetailData(null);
  };

  const handleResolveQuery = async () => {
    if (enquiryDetailData) {
      await resolveQuery(enquiryDetailData?._id);
      handleEnquiryDetailModalClose();
    }
  };

  return (
    <VendorPanelSectionWrapper component="section" p={noSectionPadding ? "0 !important" : 3}>
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!enquiryIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteQueryLoading}
      />
      {enquiryDetailData && (
        <QueryDetailModal
          enquiryData={enquiryDetailData}
          modalTitle="Enquiry Information"
          isOpen={Boolean(enquiryDetailData)}
          handleModalClose={handleEnquiryDetailModalClose}
          handleResolveQuery={handleResolveQuery}
          isLoading={resolveQueryLoading}
        />
      )}

      <StyledDataGrid
        rows={allQueriesData?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allQueriesData?.totalCount || 0}
        loading={allQueriesLoading}
        onRowClick={handleRowClick}
        handleDelete={handleDelete}
        paginationMode="server"
      />
    </VendorPanelSectionWrapper>
  );
}

export default VendorEnquiries;
