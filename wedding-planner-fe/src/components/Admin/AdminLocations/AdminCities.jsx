import { useError } from "@src/hooks/useError";
import {
  useCreateAndUpdateCity,
  useDeleteCity,
  useGetAllCities,
} from "@src/services/api/location.service";
import { useMemo, useState } from "react";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { urlToFileObj } from "@src/utils/fetchUrl";
import DialogBox from "../Common/DialogBox/DialogBox";
import CommonLayout from "../Common/CommonLayout";
import AdminLocationModal from "./AdminLocationModal";

function AdminCities({ states, cities, totalCount, error }) {
  // @Handle Server Side Error
  useError(error);

  const columns = useMemo(
    () => [
      { field: "_id", headerName: "ID", flex: 0, fontWeight: "bold" },
      { field: "name", headerName: "Name", flex: 1 },
      {
        field: "isMetroCity  ",
        headerName: "Is Metro City",
        flex: 1,
        valueGetter: (params) => params.row.isMetroCity,
      },
      {
        field: "state",
        headerName: "State",
        flex: 1,
        valueGetter: (params) => (params.row?.state?.length ? params.row?.state[0]?.name : ""),
      },
      {
        field: "action",
        headerName: "Actions",
        action: true,
      },
    ],
    []
  );

  // @API Data & States
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [cityName, setCityName] = useState("");
  const { data: allCitiesData, isFetching: allCitiesLoading } = useGetAllCities(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      searchTerm: cityName,
    },
    {
      data: cities,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: createAndUpdateCity, isPending: createAndUpdateCityLoading } =
    useCreateAndUpdateCity();
  const { mutateAsync: deleteCity, isPending: deleteCityLoading } = useDeleteCity();

  const [isAddStateModalOpen, setIsAddStateModalOpen] = useState(false);
  const [cityDeleteId, setCityDeleteId] = useState(null);
  const [editModalData, setEditModalData] = useState({});

  // @Handlers

  const handleEdit = async (id) => {
    const dataToEdit = allCitiesData?.data?.find((item) => item._id === id);

    if (dataToEdit) {
      if (dataToEdit?.thumbnail && !(dataToEdit?.thumbnail instanceof File)) {
        dataToEdit.thumbnail = await urlToFileObj(dataToEdit?.thumbnail);
      }
      setEditModalData({
        ...dataToEdit,
        state: {
          name: dataToEdit?.state[0]?.name || "",
          id: dataToEdit?.state[0]?._id || "",
        },
      });
      setIsAddStateModalOpen((prev) => !prev);
    }
  };

  const handleCloseConfirmDeleteModal = () => {
    setCityDeleteId(null);
  };

  const handleDelete = (id) => {
    setCityDeleteId(id);
  };

  const deleteSubmitHandler = async () => {
    await deleteCity(cityDeleteId);
    handleCloseConfirmDeleteModal();
  };

  const toggleAddStateModal = () => {
    setIsAddStateModalOpen((prev) => !prev);
    setEditModalData({});
  };

  const handleModalSubmit = async (data) => {
    const formData = new FormData();
    let response;

    if (!editModalData?._id || editModalData?.name !== data.name) {
      formData.append("name", data.name);
    }

    if (!editModalData?._id || editModalData?.stateId !== data?.state?.id) {
      formData.append("stateId", data?.state?.id);
    }

    if (!editModalData?._id || editModalData?.isMetroCity !== data.isMetroCity) {
      formData.append("isMetroCity", data.isMetroCity);
    }

    if (
      data.image instanceof File &&
      (!editModalData?.thumbnail ||
        data.image.name !== editModalData?.thumbnail.name ||
        data.image.size !== editModalData?.thumbnail.size)
    ) {
      formData.append("thumbnail", data.image);
    }

    if (editModalData?._id) {
      response = await createAndUpdateCity({
        body: formData,
        _id: editModalData?._id,
      });
    } else {
      response = await createAndUpdateCity({
        body: formData,
      });
    }
    return response;
  };
  const searchByCity = (name) => {
    setCityName(name);
  };
  return (
    <CommonLayout
      title="All Cities"
      searchPlaceholder="Search City"
      searchHandler={searchByCity}
      buttonHandler={toggleAddStateModal}
      apiEndPoint="location/get-all-cities"
    >
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!cityDeleteId}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteCityLoading}
      />
      {isAddStateModalOpen && (
        <AdminLocationModal
          modalTitle={editModalData ? "Edit City" : "Add City"}
          isOpen={isAddStateModalOpen}
          handleClose={toggleAddStateModal}
          submitDataToParentHandler={handleModalSubmit}
          initialData={editModalData}
          states={states}
          forCity
        />
      )}
      <StyledDataGrid
        rows={allCitiesData?.data || []}
        columns={columns}
        paginationMode="server"
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allCitiesData?.totalCount || 0}
        loading={allCitiesLoading || createAndUpdateCityLoading}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        getRowId={(row) => row._id}
      />
    </CommonLayout>
  );
}

export default AdminCities;
