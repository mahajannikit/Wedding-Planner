import { useEffect, useMemo, useState } from "react";
import { useError } from "@src/hooks/useError";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { deleteUser, getAllUsers, getUserData } from "@src/services/api/users.service";
import { USER_STATUS } from "@src/lib/constants/auth.constants";
import { useRouter } from "next/router";
import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AdminUserDetailModal from "./AdminUserDetailModal";

function AdminCustomers({ allUsers, error }) {
  const router = useRouter();

  useError(error);
  const [isLoading, setIsLoading] = useState(false);
  const [userDetailData, setUserDetailData] = useState(null);
  const [isTableDataLoading, setIsTableDataLoading] = useState(false);
  const [userIdToDelete, setUserIdToDelete] = useState(null);
  const [rows, setRows] = useState(allUsers);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  useEffect(
    () => async () => {
      if (router?.query?._id) {
        const data = await getUserData(router?.query?._id);
        setUserDetailData(data);
      }
    },
    [router?.query?._id]
  );
  // @ API FN
  const fetcher = async (searchTerm = {}) => {
    setIsTableDataLoading(true);
    const result = await getAllUsers({
      params: {
        ...paginationModel,
        ...searchTerm,
      },
    });

    if (result?.data) {
      setRows(result?.data || []);
    }
    setIsTableDataLoading(false);
  };

  const handleCloseConfirmDeleteModal = () => {
    setUserIdToDelete(null);
  };

  const handleDelete = async (id, isActive) => {
    if (isActive) {
      setUserIdToDelete(id);
    } else {
      const data = await deleteUser(id, isActive ? USER_STATUS.INACTIVE : USER_STATUS.ACTIVE);
      if (userDetailData) {
        setUserDetailData(data);
      }
      fetcher();
    }
  };

  const deleteSubmitHandler = async () => {
    setIsLoading(() => true);
    const data = await deleteUser(userIdToDelete, USER_STATUS.INACTIVE);
    if (userDetailData) {
      setUserDetailData(data);
    }
    fetcher();
    setIsLoading(() => false);
    handleCloseConfirmDeleteModal();
  };

  const handleRowClick = (rowClickedData) => {
    setUserDetailData(rowClickedData.row || null);
  };
  const handleUserDetailModalClose = () => {
    setUserDetailData(null);
  };
  // @Data
  const columns = useMemo(
    () => [
      { field: "firstName", headerName: "Name", flex: 1 },
      { field: "email", headerName: "Email", flex: 1 },
      { field: "phoneNumber", headerName: "Number", flex: 1 },
      {
        field: "isVerified",
        headerName: "Is Verified",
        flex: 1,
        valueGetter: (params) => (params.row.isVerified ? "verified" : "not verified"),
      },
      {
        field: "reviews",
        headerName: "reviews",
        flex: 1,
        valueGetter: (params) => params.row.reviews.length,
      },
      {
        field: "isActive",
        headerName: "Status",
        valueGetter: (params) => (params.row.isActive ? "active" : "inactive"),
        status: true,
      },
      {
        field: "action",
        headerName: "Actions",
        action: true,
        valueGetter: (params) => params.row.isActive,
        isToggleDelete: true,
        hideEdit: true,
      },
    ],
    []
  );
  const searchByUserName = async (name = "") => {
    await fetcher({
      searchTerm: name,
    });
  };
  return (
    <CommonLayout
      title="Customers"
      searchPlaceholder="Search categories"
      searchHandler={searchByUserName}
      buttonHandler={null}
      apiEndPoint="admin/get-all-users"
    >
      <DialogBox
        title="Are you sure want to delete it?"
        content="you can reactive this user later from"
        open={!!userIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={isLoading}
      />
      {userDetailData && (
        <AdminUserDetailModal
          userData={userDetailData}
          modalTitle="User Details"
          isOpen={Boolean(userDetailData)}
          handleModalClose={handleUserDetailModalClose}
          handleDeleteUser={handleDelete}
          isLoading={isLoading}
        />
      )}
      <StyledDataGrid
        rows={rows}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={rows.length}
        loading={isTableDataLoading}
        onRowClick={handleRowClick}
        handleDelete={handleDelete}
        getRowId={(row) => row._id}
      />
    </CommonLayout>
  );
}

export default AdminCustomers;
