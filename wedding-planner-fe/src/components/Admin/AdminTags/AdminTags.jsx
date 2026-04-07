import React, { useState } from "react";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { useError } from "@src/hooks/useError";
import { generateSlug, processSubCategories } from "@src/utils/generate.utils";
import {
  useCreateAndUpdateTags,
  useDeleteTag,
  useGetAllTags,
} from "@src/services/api/tags.services";

import DialogBox from "../Common/DialogBox/DialogBox";
import CommonLayout from "../Common/CommonLayout";
import AdminCategoriesModal from "../AdminModal/AdminCategoriesModal";

function AdminTags({ tags, totalCount, error }) {
  useError(error);
  // @Data
  const columns = [
    { field: "_id", headerName: "ID", flex: 0, fontWeight: "bold" },
    { field: "tagLabel", headerName: "Name", flex: 1 },
    { field: "tagDescription", headerName: "Description", flex: 1 },
    { field: "tagSlug", headerName: "Slug", flex: 1 },
    {
      field: "subTagsCount",
      headerName: "Sub Tags",
      valueGetter: (params) => (params.row?.subTags ? params.row?.subTags.length : 0),
      flex: 1,
    },
    {
      field: "action",
      headerName: "Actions",
      action: true,
    },
  ];
  const [tagName, setTagName] = useState("");
  // @ API FNs:
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

  const { data: allTagsData, isFetching: allTagsLoading } = useGetAllTags(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      searchTerm: tagName,
    },
    {
      data: tags,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: deleteTag, isPending: deleteTagLoading } = useDeleteTag();

  const { mutateAsync: createAndUpdateTag, isPending: createAndUpdateTagLoading } =
    useCreateAndUpdateTags();

  const [tagsIdToDelete, setCategoryIdToDelete] = useState(null);
  const [isAddCategoryModalOpen, SetIsAddCategoryModalOpen] = useState(false);
  const [editModalData, setEditModalData] = useState({});

  // @ API FN

  //   @ Handlers
  const handleEdit = (id) => {
    const dataToEdit = allTagsData?.data?.find((item) => item._id === id);
    if (dataToEdit) {
      setEditModalData({
        _id: dataToEdit._id,
        name: dataToEdit.tagLabel,
        description: dataToEdit.tagDescription,
        subcategories:
          dataToEdit?.subTags?.map((item) => ({
            name: item.subTagLabel,
            description: item.subTagDescription,
          })) || [],
      });
    }
    SetIsAddCategoryModalOpen((prev) => !prev);
  };

  const handleCloseConfirmDeleteModal = () => {
    setCategoryIdToDelete(null);
  };

  const handleDelete = async (id) => {
    setCategoryIdToDelete(id);
  };

  const deleteSubmitHandler = async () => {
    await deleteTag(tagsIdToDelete);
    handleCloseConfirmDeleteModal();
  };

  const handleToggleModal = () => {
    SetIsAddCategoryModalOpen((prev) => !prev);
    setEditModalData({});
  };

  const handleModalSubmit = async (data) => {
    const payload = {};

    // Check for changes or new data to reduce unnecessary submissions
    if (!editModalData._id || editModalData?.name !== data.name) {
      payload.tagLabel = data.name;
      // Update the slug only if the name has changed or it's a new category
      if (!editModalData._id || editModalData?.name !== data.name) {
        payload.tagSlug = generateSlug(data?.name);
      }
    }
    if (!editModalData._id || editModalData?.description !== data.description) {
      payload.tagDescription = data.description;
    }

    if (!editModalData._id) {
      payload.subTags = data.subcategories.map((subTag) => ({
        subTagLabel: subTag.name,
        subTagDescription: subTag.description,
        subTagSlug: generateSlug(data?.name, subTag.name),
      }));
    } else {
      const updateSubTags = processSubCategories(editModalData?.subcategories, data.subcategories);
      if (updateSubTags) {
        payload.subTags = updateSubTags.map((subTag) => ({
          subTagLabel: subTag.name,
          subTagDescription: subTag.description,
          subTagSlug: generateSlug(data?.name, subTag.name),
        }));
      }
    }
    let response;
    if (editModalData._id) {
      response = await createAndUpdateTag({
        _id: editModalData?._id,
        body: payload,
      });
    } else {
      response = await createAndUpdateTag({
        body: payload,
      });
    }
    return response;
  };
  const searchByTagName = (tag) => {
    setTagName(tag);
  };
  return (
    <CommonLayout
      title="Tags"
      searchPlaceholder="Search tags"
      searchHandler={searchByTagName}
      buttonHandler={handleToggleModal}
      apiEndPoint="/tags/get-all-tags"
    >
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!tagsIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteTagLoading}
      />

      {isAddCategoryModalOpen && (
        <AdminCategoriesModal
          initialData={editModalData}
          hideImageUpload
          noSubCategoryOpt={false}
          subCategoryLabel="SubTag"
          modalTitle={editModalData?._id ? "Edit tag" : "Add new tag"}
          isOpen={isAddCategoryModalOpen}
          handleClose={handleToggleModal}
          submitDataToParentHandler={handleModalSubmit}
          isLoading={createAndUpdateTagLoading}
        />
      )}

      <StyledDataGrid
        rows={allTagsData?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allTagsData?.totalCount || 0}
        loading={allTagsLoading}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </CommonLayout>
  );
}

export default AdminTags;
