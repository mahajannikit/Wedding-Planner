import { useError } from "@src/hooks/useError";
import {
  useCreateInvite,
  useDeleteInvite,
  useGetAllInvites,
  useUpdateInvite,
} from "@src/services/api/invites.service";
import React, { useState } from "react";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import ErrorService from "@src/services/errorService";
import { INVITES_VIDEO_SOURCE } from "@src/lib/constants/invites.constants";
import Loading from "@src/components/Global/Loading/Loading";

import { urlToFileObj } from "@src/utils/fetchUrl";
import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AddAdminInviteModal from "./AddAdminInviteModal";

const initialPaginationModel = {
  page: 0,
  pageSize: 10,
};

function AdminInvites({ invites, totalCount, error }) {
  useError(error);
  const columns = [
    { field: "_id", headerName: "ID", flex: 1, fontWeight: "bold" },
    { field: "title", headerName: "Title", flex: 1, fontWeight: "bold" },
    { field: "description", headerName: "Description", flex: 1, fontWeight: "bold" },
    { field: "price", headerName: "Price", flex: 1, fontWeight: "bold" },
    { field: "inviteType", headerName: "Invite Type", flex: 1, fontWeight: "bold" },
    {
      field: "action",
      headerName: "Actions",
      action: true,
    },
  ];

  const [paginationModel, setPaginationModel] = useState(initialPaginationModel);
  const [reviewsIdToDelete, setReviewIdToDelete] = useState(null);
  const [inviteName, setINviteName] = useState("");
  const [isAddInviteModalOpen, setIsAddInviteModalOpen] = useState(false);
  const [editModalData, setEditModalData] = useState(null);
  const [editModalDataFetchingImageLoading, setEditModalDataFetchingImageLoading] = useState(false);

  const { data: allInvitesData, loading: allReviewLoading } = useGetAllInvites(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
    },
    {
      searchTerm: inviteName,
    },
    {
      data: invites,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: createInvite, isPending: createInviteLoading } = useCreateInvite();

  const { mutateAsync: updateInvite, isPending: updateInviteLoading } = useUpdateInvite();
  const { mutateAsync: deleteInvite, isPending: deleteInviteLoading } = useDeleteInvite();

  const handleToggleModal = () => {
    setIsAddInviteModalOpen((prev) => !prev);
    setEditModalData(null);
  };

  const handleEdit = async (id) => {
    const dataToEdit = allInvitesData?.data?.filter((item) => item._id === id)[0];

    if (dataToEdit) {
      // @ Convert the assets into file data object for comparison
      if (dataToEdit?.assets?.length > 0) {
        setEditModalDataFetchingImageLoading(true);
        const existingAssets = dataToEdit?.assets;
        try {
          if (existingAssets?.length === 1 && existingAssets[0]?.videoUrl) {
            if (existingAssets[0]?.videoSource === INVITES_VIDEO_SOURCE.VIDEO_FILE) {
              const file = await urlToFileObj(existingAssets[0]?.videoUrl);
              dataToEdit.videoFile = file;
            } else {
              dataToEdit.videoUrl = existingAssets[0]?.videoUrl;
            }

            const thumbnailFile = await urlToFileObj(existingAssets[0]?.assetUrl);
            dataToEdit.fileData = [thumbnailFile];
          } else {
            const fileDataPromises = dataToEdit.assets.map((asset) => urlToFileObj(asset.assetUrl));

            dataToEdit.fileData = await Promise.all(fileDataPromises);
          }
        } catch (err) {
          // eslint-disable-next-line no-console
          console.error(err);
        }
      }
      setEditModalDataFetchingImageLoading(() => false);
      setEditModalData(() => dataToEdit);
      setIsAddInviteModalOpen(() => true);
    }
  };

  const handleCloseConfirmDeleteModal = () => {
    setReviewIdToDelete(null);
  };

  const handleDelete = async (id) => {
    setReviewIdToDelete(id);
  };

  const deleteSubmitHandler = async () => {
    await deleteInvite(reviewsIdToDelete);
    handleCloseConfirmDeleteModal();
  };

  const handleFormSubmit = async (data) => {
    const existingData = { ...editModalData };
    const dataKeys = Object.keys(data || {});
    if (dataKeys.length > 0) {
      const formData = new FormData();
      if (!existingData?._id) {
        dataKeys.forEach((key) => {
          if (key === "fileData") {
            data.fileData.forEach((file) => {
              formData.append("images", file);
            });
          } else if (key === "videoFile") {
            formData.append("videoFile", data.videoFile);
          } else if (key === "tags") {
            formData.append("tags", JSON.stringify(data.tags));
          } else {
            formData.append(key, data[key]);
          }
        });

        const response = await createInvite(formData);
        return response;
      }
      if (existingData?._id) {
        if (existingData?.title?.trim()?.toLowerCase() !== data?.title?.trim()?.toLowerCase()) {
          formData.append("title", data.title);
        }

        if (
          existingData?.description?.trim()?.toLowerCase() !==
          data?.description?.trim()?.toLowerCase()
        ) {
          formData.append("description", data.description);
        }

        if (
          existingData?.inviteType?.trim()?.toLowerCase() !==
          data?.inviteType?.trim()?.toLowerCase()
        ) {
          formData.append("inviteType", data.inviteType);
        }

        if (existingData?.weddingThemeId !== data?.weddingThemeId) {
          formData.append("weddingThemeId", data.weddingThemeId);
        }

        if (existingData?.weddingCultureId !== data?.weddingCultureId) {
          formData.append("weddingCultureId", data.weddingCultureId);
        }

        if (data.videoSource === INVITES_VIDEO_SOURCE.VIDEO_LINK) {
          if (existingData?.videoUrl !== data?.videoUrl) {
            formData.append("videoUrl", data.videoUrl);
            formData.append("videoSource", INVITES_VIDEO_SOURCE.VIDEO_LINK);
          }
        }

        if (data.videoSource === INVITES_VIDEO_SOURCE.VIDEO_FILE) {
          if (
            data.videoFile instanceof File &&
            (data.videoFile.name !== existingData?.videoFile?.name ||
              data.videoFile.size !== existingData?.videoFile?.size)
          ) {
            formData.append("videoFile", data.videoFile);
            formData.append("videoSource", INVITES_VIDEO_SOURCE.VIDEO_FILE);
            // delete the older video file
            if (
              existingData?.assets?.length === 1 &&
              existingData?.assets[0]?.videoUrl &&
              existingData?.assets[0]?.videoSource === INVITES_VIDEO_SOURCE.VIDEO_FILE
            ) {
              const oldVideoUrl = existingData?.assets[0]?.videoUrl;

              const isAlreadyAddedInDeleteIds = data.assetsIdToBeDeleted.find(
                (item) => item.src === oldVideoUrl
              );
              if (!isAlreadyAddedInDeleteIds) {
                // eslint-disable-next-line no-param-reassign
                data.assetsIdToBeDeleted = [
                  ...data.assetsIdToBeDeleted,
                  {
                    id: existingData?.assets[0]?._id,
                    src: oldVideoUrl,
                  },
                ];
              }
            }
          }
        }

        // @ Comparing existing images with the incoming images
        const existingFilesSet = new Set(
          existingData?.fileData?.map((file) => `${file.name}-${file.size}`)
        );

        const newFiles = data.fileData.filter((file) => {
          const fileIdentifier = `${file.name}-${file.size}`;
          return !existingFilesSet.has(fileIdentifier);
        });

        if (newFiles.length > 0) {
          newFiles.forEach((file) => formData.append("images", file));
          formData.append("tags", JSON.stringify(data.tags));
        }

        if (data?.assetsIdToBeDeleted?.length > 0) {
          formData.append("deleteAssets", JSON.stringify(data.assetsIdToBeDeleted));
        }

        const entries = Array.from(formData.entries());

        if (entries.length === 0) {
          ErrorService.sendWarnMessage("No Data to update");
        } else {
          const response = await updateInvite({ inviteId: existingData._id, formData });
          return response;
        }
      }
    }

    return null;
  };
  const searchByInvite = (invite) => {
    setINviteName(invite);
  };
  return (
    <CommonLayout
      title="Invites"
      searchPlaceholder="Search Invites"
      searchHandler={searchByInvite}
      buttonHandler={handleToggleModal}
      apiEndPoint="invite/get-invites"
    >
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!reviewsIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteInviteLoading}
      />
      {isAddInviteModalOpen && (
        <AddAdminInviteModal
          initialData={editModalData}
          isOpen={isAddInviteModalOpen}
          isLoading={createInviteLoading || updateInviteLoading}
          handleModalClose={handleToggleModal}
          submitDataToParentHandler={handleFormSubmit}
        />
      )}

      <StyledDataGrid
        rows={allInvitesData?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allInvitesData?.totalCount || 0}
        loading={allReviewLoading}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        paginationMode="server"
      />
      <Loading isOpen={editModalDataFetchingImageLoading} />
    </CommonLayout>
  );
}

export default AdminInvites;
