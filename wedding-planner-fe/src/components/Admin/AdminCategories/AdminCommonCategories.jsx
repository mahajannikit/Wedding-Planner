import React, { useMemo, useState } from "react";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { useError } from "@src/hooks/useError";
import { generateSlug } from "@src/utils/generate.utils";
import { urlToFileObj } from "@src/utils/fetchUrl";
import {
  useCreateCommonCategory,
  useDeleteCommonCategory,
  useGetAllCommonCategories,
  useUpdateCommonCategory,
} from "@src/services/api/categories.service";
import { CATEGORY_TYPE } from "@src/lib/constants/commonCategory.constants";

import DialogBox from "../Common/DialogBox/DialogBox";
import CommonLayout from "../Common/CommonLayout";
import AdminCategoriesModal from "../AdminModal/AdminCategoriesModal";

const labels = {
  [CATEGORY_TYPE.BLOG_CATEGORY]: "Blog",
  [CATEGORY_TYPE.WEDDING_CULTURE]: "Wedding Culture",
  [CATEGORY_TYPE.WEDDING_THEME]: "Wedding Theme",
};

function AdminCommonCategories({ categoriesData, totalCount, categoryType, error }) {
  useError(error);
  // @Data
  // @Data
  const columns = useMemo(() => {
    const temp = [
      { field: "_id", headerName: "ID", flex: 0, fontWeight: "bold" },
      { field: "categoryName", headerName: "Name", flex: 1 },
      { field: "description", headerName: "Description", flex: 1 },
      // The variable column will be added here based on categoryType
      { field: "banner", headerName: "Banner", flex: 1, showImage: true },
      {
        field: "action",
        headerName: "Actions",
        action: true,
      },
    ];

    // Conditionally add the variable column
    if (categoryType === CATEGORY_TYPE.BLOG_CATEGORY) {
      temp.splice(3, 0, { field: "blogCount", headerName: "Blog Count", flex: 1 });
    } else if (
      categoryType === CATEGORY_TYPE.WEDDING_CULTURE ||
      categoryType === CATEGORY_TYPE.WEDDING_THEME
    ) {
      temp.splice(3, 0, {
        field: "realWeddingCount",
        headerName: "Real Wedding Count",
        flex: 1,
      });
    }

    return temp;
  }, [categoryType]);

  const [categoryIdToDelete, setCategoryIdToDelete] = useState(null);
  const [isAddCategoryModalOpen, SetIsAddCategoryModalOpen] = useState(false);
  const [editModalData, setEditModalData] = useState({});
  const [categoryName, setCategoryName] = useState();
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

  // @ API's fn
  const { data: allCommonCategories, isFetching: allCommonCategoriesLoading } =
    useGetAllCommonCategories(
      {
        limit: paginationModel.pageSize,
        page: paginationModel.page + 1,
        searchTerm: categoryName,
      },
      categoryType,
      {
        data: categoriesData,
        totalCount,
      },
      paginationModel
    );

  const { mutateAsync: deleteCategory, isPending: deleteCategoryLoading } =
    useDeleteCommonCategory();

  const { mutateAsync: createCategory, isPending: createCategoryLoading } =
    useCreateCommonCategory();

  const { mutateAsync: updateCategory, isPending: updateCategoryLoading } =
    useUpdateCommonCategory();

  const handleEdit = (id) => {
    const dataToEdit = allCommonCategories?.data?.find((item) => item._id === id);
    if (dataToEdit) {
      setEditModalData({
        ...dataToEdit,
        name: dataToEdit.categoryName,
        description: dataToEdit.description,
        banner: dataToEdit.banner,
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
    await deleteCategory(categoryIdToDelete);
    handleCloseConfirmDeleteModal();
  };

  const handleToggleModal = () => {
    SetIsAddCategoryModalOpen((prev) => !prev);
    setEditModalData({});
  };

  const handleModalSubmit = async (data) => {
    const formData = new FormData();

    if (editModalData._id && editModalData?.banner) {
      editModalData.banner = await urlToFileObj(editModalData.banner);
    }

    // Always append categoryType and categorySlug for new categories
    if (!editModalData._id) {
      formData.append("categoryType", categoryType);
    }

    // Check for changes or new data to reduce unnecessary submissions
    if (!editModalData._id || editModalData?.name !== data.name) {
      formData.append("categoryName", data.name);
      // Update the slug only if the name has changed or it's a new category
      if (!editModalData._id || editModalData?.name !== data.name) {
        formData.append("categorySlug", generateSlug(data?.name, data?._id));
      }
    }
    if (!editModalData._id || editModalData?.description !== data.description) {
      formData.append("description", data.description);
    }

    if (
      data.bannerFile instanceof File &&
      (!editModalData.bannerFile ||
        data.bannerFile.name !== editModalData.banner.name ||
        data.bannerFile.size !== editModalData.banner.size)
    ) {
      formData.append("banner", data.bannerFile);
    }

    let response;
    if (editModalData._id) {
      response = await updateCategory({
        id: editModalData?._id,
        body: formData,
      });
    } else {
      response = await createCategory(formData);
    }

    return response;
  };
  const searchByCategoryName = (category) => {
    setCategoryName(category);
  };
  return (
    <CommonLayout
      title={`${labels[categoryType]} Categories`}
      searchPlaceholder={`Search ${labels[categoryType].toLowerCase()} categories`}
      searchHandler={searchByCategoryName}
      buttonHandler={handleToggleModal}
      apiEndPoint={`/category/get-common-categories?categoryType=${categoryType}`}
    >
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!categoryIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteCategoryLoading}
      />

      {isAddCategoryModalOpen && (
        <AdminCategoriesModal
          initialData={editModalData}
          showOnlyBanner
          noSubCategoryOpt
          modalTitle={`Add New ${labels[categoryType]} Category`}
          isOpen={isAddCategoryModalOpen}
          handleClose={handleToggleModal}
          submitDataToParentHandler={handleModalSubmit}
          isLoading={createCategoryLoading || updateCategoryLoading}
        />
      )}

      <StyledDataGrid
        rows={allCommonCategories?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allCommonCategories?.totalCount || 0}
        loading={allCommonCategoriesLoading}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </CommonLayout>
  );
}

export default AdminCommonCategories;
