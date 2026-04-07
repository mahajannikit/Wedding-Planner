import { useError } from "@src/hooks/useError";
import {
  useCreateAndUpdateStates,
  useDeleteState,
  useGetAllStates,
} from "@src/services/api/location.service";
import { useMemo, useState } from "react";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import DialogBox from "../Common/DialogBox/DialogBox";
import CommonLayout from "../Common/CommonLayout";
import AdminLocationModal from "./AdminLocationModal";

function AdminStates({ states, totalCount, error }) {
  // @ Handle Server Side Error
  useError(error);

  // @Data
  const columns = useMemo(
    () => [
      { field: "_id", headerName: "ID", flex: 0, fontWeight: "bold" },
      { field: "name", headerName: "Name", flex: 1 },
      {
        field: "abbreviation  ",
        headerName: "Abbreviation",
        flex: 1,
        valueGetter: (params) => params.row.abbreviation,
      },
      {
        field: "cites  ",
        headerName: "Cities Count",
        flex: 1,
        valueGetter: () => 0,
      },
      {
        field: "action",
        headerName: "Actions",
        action: true,
      },
    ],
    []
  );

  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [stateName, setStateName] = useState("");
  const { data: allStatesData, isFetching: allStatesLoading } = useGetAllStates(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      searchTerm: stateName,
    },
    {
      data: states,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: createAndUpdateState, isPending: createAndUpdateStatesLoading } =
    useCreateAndUpdateStates();
  const { mutateAsync: deleteState, isPending: deleteStateLoading } = useDeleteState();

  const [isAddStateModalOpen, setIsAddStateModalOpen] = useState(false);
  const [stateDeleteId, setStateDeleteId] = useState(null);
  const [editModalData, setEditModalData] = useState(null);

  //   @ Handlers

  const handleEdit = (id) => {
    const dataToEdit = allStatesData?.data.find((state) => state._id === id);

    if (dataToEdit) {
      setEditModalData({
        id,
        name: dataToEdit.name,
        abbreviation: dataToEdit.abbreviation,
      });
      setIsAddStateModalOpen((prev) => !prev);
    }
  };

  const handleCloseConfirmDeleteModal = () => {
    setStateDeleteId(null);
  };

  const handleDelete = (id) => {
    setStateDeleteId(id);
  };

  const deleteSubmitHandler = async () => {
    await deleteState(stateDeleteId);
    handleCloseConfirmDeleteModal();
  };

  const toggleAddStateModal = () => {
    setIsAddStateModalOpen((prev) => !prev);
    setEditModalData(null);
  };

  const handleModalSubmit = async (data) => {
    let response;
    const reqBody = { name: data.name, abbreviation: data.abbreviation };
    if (editModalData?.id) {
      response = await createAndUpdateState({
        body: reqBody,
        _id: editModalData.id,
      });
    } else {
      response = await createAndUpdateState({
        body: reqBody,
      });
    }
    return response;
  };
  const serachByState = (name) => {
    setStateName(name);
  };
  return (
    <CommonLayout
      title="All States"
      searchPlaceholder="Search States"
      searchHandler={serachByState}
      buttonHandler={toggleAddStateModal}
      apiEndPoint="location/get-all-states"
    >
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!stateDeleteId}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteStateLoading}
      />
      {isAddStateModalOpen && (
        <AdminLocationModal
          modalTitle={editModalData ? "Edit State" : "Add State"}
          isOpen={isAddStateModalOpen}
          handleClose={toggleAddStateModal}
          submitDataToParentHandler={handleModalSubmit}
          initialData={editModalData}
          hideImageUpload
          isLoading={createAndUpdateStatesLoading}
        />
      )}
      <StyledDataGrid
        rows={allStatesData?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allStatesData?.totalCount || 0}
        loading={allStatesLoading}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        paginationMode="server"
      />
    </CommonLayout>
  );
}

export default AdminStates;
