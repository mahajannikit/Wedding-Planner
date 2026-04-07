/* eslint-disable no-underscore-dangle */
import { useError } from "@src/hooks/useError";
import React, { useMemo, useState } from "react";
import {
  useCreateVendorCategory,
  useDeleteVendorCategory,
  useGetAllVendorCategories,
  useUpdateVendorCategory,
} from "@src/services/api/categories.service";
import { urlToFileObj } from "@src/utils/fetchUrl";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { generateSlug, processSubCategories } from "@src/utils/generate.utils";
import { isFormDataEmpty } from "@src/utils/commonFn";
import ErrorService from "@src/services/errorService";
import Loading from "@src/components/Global/Loading/Loading";

import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AdminCategoriesModal from "../AdminModal/AdminCategoriesModal";

function AdminVendorCategories({ vendorCategories, totalCount, error }) {
  // @ Handle Server Side Error
  useError(error);
  // @Data
  const columns = useMemo(
    () => [
      { field: "_id", headerName: "ID", flex: 0, fontWeight: "bold" },
      { field: "categoryName", headerName: "Name", flex: 1 },
      { field: "description", headerName: "Description", flex: 1 },
      { field: "categorySlug", headerName: "Slug", flex: 1 },
      { field: "thumbnail", headerName: "Thumbnail", flex: 1, showImage: true },
      { field: "banner", headerName: "Banner", flex: 1, showImage: true },
      {
        field: "subCategoryCount",
        headerName: "Sub Categories",
        flex: 1,
        valueGetter: (params) => params.row.subCategory.length,
      },
      {
        field: "totalCount",
        headerName: "Total Vendors",
        valueGetter: (params) => params.row.vendorData.length,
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
        hideEdit: false,
        width: 130,
      },
    ],
    []
  );
  const [vendorCategoryIdToDelete, setVendorCategoryIdToDelete] = useState(null);
  const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false);
  const [isEditLoading, setIsEditLoading] = useState(false);
  const [editModalData, setEditModalData] = useState({});
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [categoryName, setCategoryName] = useState("");
  // @ API's fn
  const { data: allVendorCategories, isFetching: allVendorCategoriesLoading } =
    useGetAllVendorCategories(
      {
        limit: paginationModel.pageSize,
        page: paginationModel.page + 1,
        searchTerm: categoryName,
      },
      {
        data: vendorCategories,
        totalCount,
      },
      paginationModel
    );

  const { mutateAsync: deleteVendorCategory, isPending: deleteVendorCategoryLoading } =
    useDeleteVendorCategory();

  const { mutateAsync: createVendorCategory, isPending: createVendorCategoryLoading } =
    useCreateVendorCategory();

  const { mutateAsync: updateVendorCategory, isPending: updateVendorCategoryLoading } =
    useUpdateVendorCategory();

  const handleEdit = async (id) => {
    setIsEditLoading(true);
    const dataToEdit = allVendorCategories?.data?.find((item) => item._id === id);

    if (dataToEdit) {
      const subcategories = await Promise.all(
        dataToEdit?.subCategory?.map(async (item) => ({
          _id: item._id,
          name: item.subCategoryName,
          description: item.subCategoryDescription,
          banner: item.subCategoryBanner ? await urlToFileObj(item.subCategoryBanner) : null,
          thumbnail: item.subCategoryThumbnail
            ? await urlToFileObj(item.subCategoryThumbnail)
            : null,
        })) || []
      );

      setEditModalData({
        ...dataToEdit,
        name: dataToEdit.categoryName,
        description: dataToEdit.description,
        thumbnail: dataToEdit.thumbnail,
        banner: dataToEdit.banner,
        subcategories,
      });
      setIsEditLoading(false);
      setOpenAddCategoryModal((prev) => !prev);
    }
  };

  const handleCloseConfirmDeleteModal = () => {
    setVendorCategoryIdToDelete(null);
  };

  const handleDelete = async (id, isActive) => {
    if (isActive) {
      setVendorCategoryIdToDelete(id);
    } else {
      await deleteVendorCategory({
        active: !isActive,
        id,
      });
    }
  };
  const deleteSubmitHandler = async () => {
    await deleteVendorCategory({
      active: false,
      id: vendorCategoryIdToDelete,
    });
    handleCloseConfirmDeleteModal();
  };

  const handleToggleModal = () => {
    setOpenAddCategoryModal((prev) => !prev);
    setEditModalData({});
  };

  const handleModalSubmit = async (data) => {
    const existingData = { ...editModalData };

    const formData = new FormData();
    if (existingData._id) {
      if (existingData?.banner && !(existingData?.banner instanceof File)) {
        existingData.banner = await urlToFileObj(existingData?.banner);
      }
      if (existingData?.thumbnail && !(existingData?.thumbnail instanceof File)) {
        existingData.thumbnail = await urlToFileObj(existingData?.thumbnail);
      }
    }

    // Check for changes or new data to reduce unnecessary submissions
    if (!existingData._id || existingData?.name !== data.name) {
      formData.append("categoryName", data.name);
      // Update the slug only if the name has changed or it's a new category
      if (!existingData._id || existingData?.name !== data.name) {
        formData.append("categorySlug", generateSlug(data?.name));
      }
    }
    if (!existingData._id || existingData?.description !== data.description) {
      formData.append("description", data.description);
    }

    if (!existingData._id || existingData?.isFeatured !== data.isFeatured) {
      formData.append("isFeatured", data.isFeatured);
    }

    if (!existingData._id || existingData?.isPrimary !== data.isPrimary) {
      formData.append("isPrimary", data.isPrimary);
    }

    if (
      data.bannerFile instanceof File &&
      (!existingData?.banner ||
        data.bannerFile?.name !== existingData.banner?.name ||
        data.bannerFile?.size !== existingData.banner?.size)
    ) {
      formData.append("banner", data.bannerFile);
    }

    if (
      data.thumbnailFile instanceof File &&
      (!existingData?.thumbnail ||
        data.thumbnailFile?.name !== existingData.thumbnail?.name ||
        data.thumbnailFile?.size !== existingData.thumbnail?.size)
    ) {
      formData.append("thumbnail", data.thumbnailFile);
    }

    // // Append subcategories

    if (!existingData._id) {
      data.subcategories.forEach((subcat, index) => {
        formData.append(`subCategoryName_${index}`, subcat.name);
        formData.append(`subCategorySlug_${index}`, generateSlug(data?.name, subcat?.name));
        formData.append(`subCategoryDescription_${index}`, subcat.description);
        if (subcat.bannerFile instanceof File) {
          formData.append(`subCategoryBanner_${index}`, subcat.bannerFile);
        }
        if (subcat.thumbnailFile instanceof File) {
          formData.append(`subCategoryThumbnail_${index}`, subcat.thumbnailFile);
        }
      });
    } else {
      const updateSubTags = processSubCategories(existingData?.subcategories, data.subcategories);

      const isNewSubCategoryAdded = updateSubTags
        ? updateSubTags.length > 0 && updateSubTags.filter((item) => !item._id)
        : [];

      if (isNewSubCategoryAdded.length > 0) {
        isNewSubCategoryAdded.forEach((subcat, index) => {
          formData.append(`subCategoryName_${index}`, subcat.name);
          formData.append(`subCategorySlug_${index}`, generateSlug(data?.name, subcat?.name));
          formData.append(`subCategoryDescription_${index}`, subcat.description);
          if (subcat.bannerFile instanceof File) {
            formData.append(`subCategoryBanner_${index}`, subcat.bannerFile);
          }
          if (subcat.thumbnailFile instanceof File) {
            formData.append(`subCategoryThumbnail_${index}`, subcat.thumbnailFile);
          }
        });
      }

      if (data?.subCategoriesToBeDeleted?.length > 0) {
        formData.append("deleteSubCategoriesId", JSON.stringify(data?.subCategoriesToBeDeleted));
      }
    }
    let response;
    if (existingData._id) {
      if (isFormDataEmpty(formData)) {
        return ErrorService.sendWarnMessage("No fields to updated");
      }
      response = await updateVendorCategory({
        _id: existingData?._id,
        body: formData,
      });
    } else {
      response = await createVendorCategory(formData);
    }
    return response;
  };
  const searchByCategoryName = (name) => {
    setCategoryName(name);
  };
  return (
    <CommonLayout
      title="Vendor Categories"
      searchPlaceholder="Search categories"
      searchHandler={searchByCategoryName}
      buttonHandler={handleToggleModal}
      apiEndPoint="/category/get-vendor-categories"
    >
      <DialogBox
        title="Are you sure want to delete it?"
        content="you can reactive this vendor category later"
        open={!!vendorCategoryIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteVendorCategoryLoading}
      />
      {openAddCategoryModal && (
        <AdminCategoriesModal
          initialData={editModalData}
          showOnlyBanner={false}
          noSubCategoryOpt={false}
          modalTitle={editModalData._id ? "Edit Vendor Category" : "Add New Category"}
          isOpen={openAddCategoryModal}
          handleClose={handleToggleModal}
          submitDataToParentHandler={handleModalSubmit}
          isLoading={createVendorCategoryLoading || updateVendorCategoryLoading}
          showCheckboxes
        />
      )}

      <StyledDataGrid
        rows={allVendorCategories?.data || []}
        columns={columns}
        paginationMode="server"
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allVendorCategories?.totalCount || 0}
        loading={allVendorCategoriesLoading}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
      <Loading isOpen={isEditLoading} />
    </CommonLayout>
  );
}

export default AdminVendorCategories;
