import React, { useMemo, useState } from "react";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { useError } from "@src/hooks/useError";
import { haveArraysChanged, isFormDataEmpty } from "@src/utils/commonFn";
import { urlToFileObj } from "@src/utils/fetchUrl";
import ErrorService from "@src/services/errorService";
import {
  useCreateWeddingTale,
  useDeleteWeddingTale,
  useGetAllWeddingTales,
  useUpdateWeddingTale,
} from "@src/services/api/weddingTales.service";

import { methodType } from "@src/services/apiEndpoints";
import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AdminWeddingTaleModal from "./AdminWeddingTaleModal";

// @ Utility fn:
export function findDifferences(original, updated) {
  const result = {};

  Object.keys(updated).forEach((key) => {
    if (!original[key]) {
      result[key] = updated[key];
    } else {
      const newUrls = updated[key].filter((url) => !original[key].includes(url));
      if (newUrls.length > 0) {
        result[key] = newUrls;
      }
    }
  });

  return result;
}

function AdminWeddingTales({ weddingTales, vendorsData, totalCount, error }) {
  useError(error);
  const columns = useMemo(
    () => [
      { field: "_id", headerName: "ID", flex: 0 },
      {
        field: "banner",
        headerName: "Banner",
        flex: 1,
        showImage: true,
      },
      {
        field: "thumbnail",
        headerName: "Thumbnail",
        flex: 1,
        showImage: true,
      },
      { field: "groomName", headerName: "Groom Name", flex: 1 },
      { field: "brideName", headerName: "Brid Name", flex: 1 },
      {
        field: "weddingThemeDetails",
        headerName: "Wedding Theme",
        flex: 1,
        valueGetter: (params) => params?.row?.weddingThemeDetails?.categoryName || "",
      },
      {
        field: "weddingCultureDetails",
        headerName: "Wedding Culture",
        flex: 1,
        valueGetter: (params) => params?.row?.weddingCultureDetails?.categoryName || "",
      },
      { field: "description", headerName: "Description", flex: 1, parseHTML: true },
      {
        field: "tags",
        headerName: "Hashtags",
        flex: 1,
        valueGetter: (params) =>
          (params?.row?.tagDetails?.length &&
            params?.row?.tagDetails?.map((tag) => tag?.tagLabel).join(", ")) ||
          "No Tags Found",
      },
      {
        field: "taggedVendorData",
        headerName: "Tagged Vendor",
        flex: 1,
        valueGetter: (params) => params?.row?.taggedVendorData?.length || 0,
      },

      {
        field: "action",
        headerName: "Actions",
        action: true,
      },
    ],
    []
  );

  const [editModalData, setEditModalData] = useState(null);
  const [isCreateWeddingTaleModalOpen, setIsCreateWeddingTaleModalOpen] = useState(false);
  const [blogIdToDelete, setBlogIdToDelete] = useState(null);
  const [weddingTaleName,setWeddingTaleName] = useState("")
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

  const { data: allWeddingTales, isFetching: allWeddingTalesLoading } = useGetAllWeddingTales(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      searchTerm: weddingTaleName,
    },
    {},
    {
      data: weddingTales,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: deleteWeddingTale, isPending: deleteWeddingTaleLoading } =
    useDeleteWeddingTale();

  const { mutateAsync: createWeddingTale, isPending: createWeddingTaleLoading } =
    useCreateWeddingTale();

  const { mutateAsync: updateWeddingTale, isPending: updateWeddingTaleLoading } =
    useUpdateWeddingTale();

  // @ Handlers:
  const handleToggleModal = () => {
    setIsCreateWeddingTaleModalOpen((prev) => !prev);
    setEditModalData({});
  };

  const handleEditWeddingTale = (weddingTaleId) => {
    const weddingTaleData = allWeddingTales.data.find(
      (weddingTale) => weddingTale._id === weddingTaleId
    );

    const imagesByAlbum = weddingTaleData?.assets?.reduce((acc, item) => {
      if (item.album && item.assetType !== "video") {
        if (!acc[item.album]) {
          acc[item.album] = [];
        }
        acc[item.album].push(item.assetUrl);
      }
      return acc;
    }, {});

    setEditModalData({
      ...weddingTaleData,
      imagesByAlbum,
    });
    setIsCreateWeddingTaleModalOpen(true);
  };

  const handleCloseConfirmDeleteModal = () => {
    setBlogIdToDelete(null);
  };

  const deleteSubmitHandler = async () => {
    await deleteWeddingTale(blogIdToDelete);
    handleCloseConfirmDeleteModal();
  };

  const handleDelete = (blogId) => {
    setBlogIdToDelete(blogId);
  };

  const handleWeddingTaleCreateAndUpdate = async (values) => {
    const formData = new FormData();

    if (editModalData?._id) {
      if (editModalData?.banner && !(editModalData?.banner instanceof File)) {
        editModalData.banner = await urlToFileObj(editModalData?.banner);
      }
      if (editModalData?.thumbnail && !(editModalData?.thumbnail instanceof File)) {
        editModalData.thumbnail = await urlToFileObj(editModalData?.thumbnail);
      }
    }

    if (
      !editModalData?._id ||
      editModalData?.title?.trim().toLowerCase() !== values?.title?.trim()?.toLowerCase()
    ) {
      const title = values?.title?.trim()?.toLowerCase();
      formData.append("title", title);
    }

    if (
      !editModalData?._id ||
      editModalData?.groomName?.trim().toLowerCase() !== values?.groomName?.trim().toLowerCase()
    ) {
      formData.append("groomName", values?.groomName);
    }
    if (
      !editModalData?._id ||
      editModalData?.brideName?.trim().toLowerCase() !== values?.brideName?.trim().toLowerCase()
    ) {
      formData.append("brideName", values?.brideName);
    }

    if (!editModalData?._id || editModalData?.weddingCity !== values?.weddingCity) {
      formData.append("weddingCity", values?.weddingCity);
    }

    if (!editModalData?._id || editModalData?.weddingDate !== values?.weddingDate) {
      formData.append("weddingDate", values?.weddingDate);
    }

    if (!editModalData?._id || editModalData?.weddingThemeId !== values?.weddingThemeId) {
      formData.append("weddingThemeId", values?.weddingThemeId);
    }

    if (!editModalData?._id || editModalData?.weddingCultureId !== values?.weddingCultureId) {
      formData.append("weddingCultureId", values?.weddingCultureId);
    }

    if (!editModalData?._id || haveArraysChanged(editModalData?.tags, values?.tags)) {
      formData.append("tags", JSON.stringify(values?.tags));
    }

    if (
      !editModalData?._id ||
      haveArraysChanged(editModalData?.taggedVendors, values?.taggedVendors)
    ) {
      formData.append("taggedVendors", JSON.stringify(values?.taggedVendors));
    }

    if (!editModalData?._id || editModalData?.description !== values?.description) {
      formData.append("description", values?.description);
    }

    if (
      values?.banner instanceof File &&
      (!editModalData?.banner ||
        values?.banner.name !== editModalData?.banner.name ||
        values?.banner.size !== editModalData?.banner.size)
    ) {
      formData.append("banner", values?.banner);
    }

    if (
      values?.thumbnail instanceof File &&
      (!editModalData?.thumbnail ||
        values?.thumbnail.name !== editModalData?.thumbnail.name ||
        values?.thumbnail.size !== editModalData?.thumbnail.size)
    ) {
      formData.append("thumbnail", values?.thumbnail);
    }

    if (!editModalData?._id && Object.keys(values?.albums)?.length) {
      formData.append("albums", JSON.stringify(values.albums));
    }

    if (editModalData?._id) {
      const differences = findDifferences(editModalData?.imagesByAlbum, values?.albums);
      if (Object.keys(differences)?.length) {
        formData.append("albums", JSON.stringify(differences));
      }

      if (values?.imagesToBeDeleted?.length) {
        formData.append("deleteImages", JSON.stringify(values?.imagesToBeDeleted));
      }
    }

    let response = null;
    if (editModalData?._id) {
      if (isFormDataEmpty(formData)) {
        return ErrorService.sendWarnMessage("No fields to updated");
      }
      response = await updateWeddingTale({
        body: formData,
        _id: editModalData._id,
      });
    } else {
      response = await createWeddingTale(formData);
    }
    return response;
  };
  const getWeddingTaleBySearch = (weddingTale) => {
    setWeddingTaleName(weddingTale);
  };
  return (
    <CommonLayout
      title="Wedding Tales"
      searchPlaceholder="Search wedding tales"
      searchHandler={getWeddingTaleBySearch}
      buttonHandler={handleToggleModal}
      apiEndPoint="wedding-tale/get-all-wedding-tales"
      methodType={methodType.POST}
    >
      {isCreateWeddingTaleModalOpen && (
        <AdminWeddingTaleModal
          initialData={editModalData}
          isOpen={isCreateWeddingTaleModalOpen}
          modalTitle={editModalData?._id ? "Edit Wedding Tale Details" : "Add Wedding Tale"}
          handleClose={handleToggleModal}
          handleModalSubmit={handleWeddingTaleCreateAndUpdate}
          loading={createWeddingTaleLoading || updateWeddingTaleLoading}
          vendorsData={vendorsData}
        />
      )}
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!blogIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteWeddingTaleLoading}
      />
      <StyledDataGrid
        rows={allWeddingTales?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allWeddingTales?.totalCount || 0}
        loading={allWeddingTalesLoading}
        handleEdit={handleEditWeddingTale}
        handleDelete={handleDelete}
      />
    </CommonLayout>
  );
}

export default AdminWeddingTales;
