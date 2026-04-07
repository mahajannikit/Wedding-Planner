/* eslint-disable indent */
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";

import { useError } from "@src/hooks/useError";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import {
  getVendorData,
  useGetAllVendors,
  useUpdateVendor,
  useUpdateVendorActiveStatus,
} from "@src/services/api/users.service";
import { USER_STATUS } from "@src/lib/constants/auth.constants";
import ErrorService from "@src/services/errorService";
// import { QUESTION_PLACEHOLDERS } from "@src/lib/constants/questions.constants";

import { methodType } from "@src/services/apiEndpoints";
import { extractDigitAndSuffix } from "@src/utils/commonFn";
import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AdminVendorEditModal from "../AdminModal/AdminVendorEditModal/AdminVendorEditModal";
import AdminVendorDetailModal from "./AdminVendorDetailModal";

function AdminVendors({ allVendors, totalCount, error }) {
  const router = useRouter();
  useError(error);
  const columns = useMemo(
    () => [
      { field: "businessName", headerName: "Name", flex: 1 },
      { field: "email", headerName: "Email", flex: 1 },
      { field: "phoneNumber", headerName: "Number", flex: 1 },
      {
        field: "city",
        headerName: "City",
        flex: 1,
        valueGetter: (params) => params.row.city[0]?.name || "N/A",
      },
      {
        field: "subCategory",
        headerName: "Sub Category",
        flex: 1,
        valueGetter: (params) =>
          params.row.categoryData?.[0]?.subCategory
            ? params.row.categoryData[0].subCategory
                .map((subCat) => subCat.subCategoryName)
                .join(", ")
            : "N/A",
      },
      {
        field: "categoryData",
        headerName: "Category",
        flex: 1,
        valueGetter: (params) => params.row.categoryData?.[0]?.categoryName?.trim() || "N/A",
      },

      {
        field: "isVerified",
        headerName: "Is Verified",
        flex: 1,
        valueGetter: (params) => (params?.row?.isVerified ? "verified" : "not verified"),
      },
      {
        field: "isSubscriptionActive",
        headerName: "Subscription Status",
        flex: 1,
        valueGetter: (params) => {
          // eslint-disable-next-line no-unsafe-optional-chaining
          const { activeStatus, isSubscriptionActive } = params?.row;

          if (activeStatus === "active") {
            if (isSubscriptionActive) {
              return "Active";
            }
            return "Expired";
          }

          return "N/A";
        },
      },
      {
        field: "activeStatus",
        headerName: "Status",
        status: true,
      },
      {
        field: "reviewCount",
        headerName: "reviews",
      },
      {
        field: "enquiryCount",
        headerName: "enquiries",
      },
      {
        field: "action",
        headerName: "Actions",
        action: true,
        valueGetter: (params) => params?.row?.isActive,
        isToggleDelete: false,
        isSelectOption: true,
        hideEdit: false,
        width: 170,
      },
    ],
    []
  );

  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [searchVendorName, setVendorName] = useState("");
  const [isVendorEditModalOpen, setIsVendorEditModalOpen] = useState(false);
  const [vendorIdToBeInactive, setVendorIdToBeInactive] = useState(null);
  const [editModalData, setEditModalData] = useState({});
  const [vendorDetailData, setVendorDetailData] = useState(null);
  const { data: allVendorsData, isFetching: allVendorsLoading } = useGetAllVendors(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      searchTerm: searchVendorName,
    },
    {},
    {
      data: allVendors,
      totalCount,
    }
  );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(
    () => async () => {
      if (router?.query?._id) {
        const data = await getVendorData(router?.query?._id);
        setVendorDetailData(data);
      }
    },
    [router?.query?._id]
  );
  const { mutateAsync: updateVendorActiveStatus, isPending: updateVendorActiveStatusLoading } =
    useUpdateVendorActiveStatus();

  const { mutateAsync: updateVendor, isPending: updateVendorLoading } = useUpdateVendor();

  const handleCloseConfirmDeleteModal = () => {
    setVendorIdToBeInactive(null);
  };

  const handleEdit = (id) => {
    const dataToEdit = allVendorsData?.data?.find((item) => item._id === id);
    if (dataToEdit) {
      setEditModalData({
        ...dataToEdit,
      });
    }
    setIsVendorEditModalOpen((prev) => !prev);
  };

  const handleStatusChange = async (id, activeStatus) => {
    if (activeStatus === USER_STATUS.INACTIVE) {
      setVendorIdToBeInactive(id);
    } else {
      const data = await updateVendorActiveStatus({
        id,
        status: activeStatus,
      });
      if (vendorDetailData) {
        setVendorDetailData(data);
      }
    }
  };

  const changeStatusHandler = async () => {
    const data = await updateVendorActiveStatus({
      id: vendorIdToBeInactive,
      status: USER_STATUS.INACTIVE,
    });
    handleCloseConfirmDeleteModal();
    if (vendorDetailData) {
      setVendorDetailData(data);
    }
  };

  const handleToggleModal = () => {
    setIsVendorEditModalOpen((prev) => !prev);
    setEditModalData({});
  };

  const handleModalSubmit = async (data) => {
    const formData = new FormData();
    const dataObj = Object.keys(data);

    if (dataObj.length > 0) {
      dataObj.forEach((key) => {
        if (key === "subCategory" || key === "otherCities") {
          formData.append(key, JSON.stringify(data[key]));
        } else if (key === "questions") {
          if (data.questions?.length) {
            const priceQueText =
              "What is the price for your most frequently booked service for a single day?".toLowerCase();
            const temp = data.questions.map((que) => {
              if (que.questionLabel.toLowerCase().includes(priceQueText)) {
                formData.append("mainPrice", extractDigitAndSuffix(que.answer).digit);
                formData.append("mainServicePrice", extractDigitAndSuffix(que.answer).digit);
              }
              return {
                questionId: que._id,
                answer: que.answer,
              };
            });
            formData.append("additionalQA", JSON.stringify(temp));
          }
        } else {
          formData.append(key, data[key]);
        }
      });

      const result = await updateVendor({
        id: editModalData?._id,
        body: formData,
      });
      return result;
    }
    ErrorService.sendWarnMessage("No data to update");
    return null;
  };
  const handleVendorDetailModalClose = () => {
    setVendorDetailData(null);
  };
  const handleRowClick = (userData) => {
    setVendorDetailData(userData.row || null);
  };
  const getVendorBySearch = (vendorName) => {
    setVendorName(vendorName);
  };
  // @Data

  return (
    <CommonLayout
      title="Vendors"
      searchPlaceholder="Search Vendors By Name"
      searchHandler={getVendorBySearch}
      buttonHandler={null}
      apiEndPoint="admin/get-all-vendors"
      methodType={methodType.POST}
    >
      <DialogBox
        title="Are you sure want to inactive vendor?"
        content="you can reactive this vendor later"
        open={!!vendorIdToBeInactive}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={changeStatusHandler}
        loading={updateVendorActiveStatusLoading}
      />
      {isVendorEditModalOpen && (
        <AdminVendorEditModal
          initialData={editModalData}
          isOpen={isVendorEditModalOpen}
          handleModalClose={handleToggleModal}
          isLoading={updateVendorActiveStatusLoading || updateVendorLoading}
          submitDataToParentHandler={handleModalSubmit}
        />
      )}
      {vendorDetailData && (
        <AdminVendorDetailModal
          modalTitle="Vendor Details"
          isOpen={Boolean(vendorDetailData)}
          handleModalClose={handleVendorDetailModalClose}
          onRowClick={handleRowClick}
          userDetailData={vendorDetailData}
          handleStatusChange={handleStatusChange}
          isLoading={updateVendorActiveStatusLoading}
        />
      )}
      <StyledDataGrid
        rows={allVendorsData?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        onRowClick={handleRowClick}
        rowCount={allVendorsData?.totalCount || 0}
        loading={allVendorsLoading}
        handleEdit={handleEdit}
        handleStatusChange={handleStatusChange}
        paginationMode="server"
      />
    </CommonLayout>
  );
}

export default AdminVendors;
