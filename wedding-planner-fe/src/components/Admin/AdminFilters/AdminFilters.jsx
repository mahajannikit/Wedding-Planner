import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { useMemo, useState } from "react";
import { useError } from "@src/hooks/useError";

import { hasArrayOfObjectsChanged, haveArraysChanged } from "@src/utils/commonFn";

import {
  useCreateAndUpdateFilters,
  useDeleteFilter,
  useGetAllFilters,
} from "@src/services/api/filter.service";
import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AdminFilterModal from "../AdminModal/AdminQuestionFilterModal";

function AdminFilterPage({ filters, totalCount, questions, error }) {
  useError(error);
  const columns = useMemo(
    () => [
      { field: "_id", headerName: "ID", flex: 0 },
      { field: "filterLabel", headerName: "Filter", flex: 1 },
      { field: "filterType", headerName: "Filter Type", flex: 1 },
      { field: "isPrimary", headerName: "is Primary", flex: 1 },
      {
        field: "options",
        headerName: "Filter Options",
        flex: 1,
        valueGetter: (params) =>
          params?.row?.options?.length > 0
            ? params?.row?.options?.map((opt) => opt?.label || "")?.join(", ")
            : "No Options",
      },
      {
        field: "vendorCategory",
        headerName: "Vendor Category",
        flex: 1,
        valueGetter: (params) =>
          params?.row?.vendorCategoryData?.length > 0
            ? params?.row?.vendorCategoryData?.map((item) => item.categoryName).join(", ")
            : "No Vendor Category Found",
      },
      {
        field: "action",
        headerName: "Actions",
        action: true,
      },
    ],
    []
  );
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [editModalData, setEditModalData] = useState({});
  const [filterIdToDelete, setFilterIdToDelete] = useState(null);
  const [filterName, setFilterName] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });

  // @ API FNs
  const { data: allFilters, isFetching: allFiltersLoading } = useGetAllFilters(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      searchTerm: filterName,
    },
    {
      data: filters,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: deleteFilter, isPending: deleteFilterLoading } = useDeleteFilter();

  const { mutateAsync: createAndUpdateFilter, isPending: createAndUpdateFilterLoading } =
    useCreateAndUpdateFilters();

  const handleToggleModal = () => {
    setOpenCreateModal((prev) => !prev);
    setEditModalData({});
  };

  const handleEditFilter = (id) => {
    const dataToEdit = allFilters?.data.find((item) => item._id === id);
    setEditModalData({
      label: dataToEdit?.filterLabel,
      type: dataToEdit?.filterType,
      ...dataToEdit,
    });
    setOpenCreateModal(() => true);
  };

  const handleCloseConfirmDeleteModal = () => {
    setFilterIdToDelete(null);
  };

  const deleteSubmitHandler = async () => {
    await deleteFilter(filterIdToDelete);
    handleCloseConfirmDeleteModal();
  };

  const handleDelete = (filterId) => {
    setFilterIdToDelete(filterId);
  };

  const handleModalSubmit = async (data) => {
    const payload = {};

    if (!editModalData._id || editModalData?.label !== data.label) {
      payload.filterLabel = data.label;
    }

    if (!editModalData._id || editModalData?.questionId !== data.questionId) {
      payload.questionId = data.questionId;
    }

    if (!editModalData._id || editModalData?.type !== data.type) {
      payload.filterType = data.type;
    }

    if (!editModalData._id || editModalData?.isPrimary !== data.isPrimary) {
      payload.isPrimary = data.isPrimary;
    }

    if (editModalData._id) {
      const changesInOpt = hasArrayOfObjectsChanged(editModalData?.options || [], data.options);

      if (changesInOpt) {
        payload.options = data.options;
      }

      const changesInVendorIds = haveArraysChanged(
        editModalData?.vendorCategoriesIds || [],
        data.vendorCategoriesIds
      );

      if (changesInVendorIds) {
        payload.vendorCategoriesIds = data.vendorCategoriesIds;
      }

      if (
        editModalData?.range?.min !== data?.range?.min ||
        editModalData?.range?.max !== data?.range?.max
      ) {
        payload.range = data.range;
      }
    } else {
      payload.options = data.options;
      payload.vendorCategoriesIds = data.vendorCategoriesIds;
      payload.range = data.range;
    }

    let response = null;
    if (editModalData?._id && Object.keys(payload).length > 0) {
      response = await createAndUpdateFilter({
        body: payload,
        _id: editModalData?._id,
      });
    }

    if (!editModalData?._id) {
      response = await createAndUpdateFilter({
        body: payload,
      });
    }

    return response;
  };
  const searchByFilterName = (filter) => {
    setFilterName(filter)
  }
  return (
    <CommonLayout
      title="Filters"
      searchPlaceholder="Search filter"
      searchHandler={searchByFilterName}
      buttonHandler={handleToggleModal}
      apiEndPoint="filter/get-all-filters"
    >
      {openCreateModal && (
        <AdminFilterModal
          initialData={editModalData}
          isOpen={openCreateModal}
          modalTitle={editModalData?._id ? "Edit Filter" : "Add Filter"}
          handleModalClose={handleToggleModal}
          submitDataToParentHandler={handleModalSubmit}
          questionsData={questions}
          isLoading={createAndUpdateFilterLoading}
          forFilters
        />
      )}

      <DialogBox
        title="Are you sure want to delete it?"
        open={!!filterIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteFilterLoading}
      />
      <StyledDataGrid
        rows={allFilters?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allFilters?.totalCount || 0}
        loading={allFiltersLoading}
        handleEdit={handleEditFilter}
        handleDelete={handleDelete}
      />
    </CommonLayout>
  );
}

export default AdminFilterPage;
