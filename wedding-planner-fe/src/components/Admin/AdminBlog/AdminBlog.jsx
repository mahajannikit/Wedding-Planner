import React, { useMemo, useState } from "react";
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { useError } from "@src/hooks/useError";
import {
  useCreateBlog,
  useDeleteBlog,
  useGetAllBlogs,
  useUpdateBlog,
} from "@src/services/api/blogs.service";
import { findNonCommonItems, haveArraysChanged, isFormDataEmpty } from "@src/utils/commonFn";
import { urlToFileObj } from "@src/utils/fetchUrl";
import ErrorService from "@src/services/errorService";

import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AdminBlogModal from "./AdminBlogModal";

const initialPaginationModel = {
  page: 0,
  pageSize: 10,
};

function AdminBlog({ blogs, totalCount, error }) {
  useError(error);
  const columns = useMemo(
    () => [
      { field: "_id", headerName: "ID", flex: 0 },
      { field: "title", headerName: "Title", flex: 1 },
      { field: "author", headerName: "Author", flex: 1 },
      { field: "readTime", headerName: "Read Time", flex: 1 },
      {
        field: "categoryDetails",
        headerName: "Category",
        flex: 1,
        valueGetter: (params) => params?.row?.categoryDetails?.categoryName || "",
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
      { field: "banner", headerName: "Banner", flex: 1, showImage: true },
      {
        field: "action",
        headerName: "Actions",
        action: true,
      },
    ],
    []
  );
  const [blogName, setBlogName] = useState("");
  const [paginationModel, setPaginationModel] = useState(initialPaginationModel);
  const { data: allBlogsData, isFetching: allBlogsLoading } = useGetAllBlogs(
    {
      searchTerm: blogName,
    },
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
    },
    {
      data: blogs,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: deleteBlog, isPending: deleteBlogLoading } = useDeleteBlog();

  const { mutateAsync: createBlog, isPending: createBlogLoading } = useCreateBlog();

  const { mutateAsync: updateBlog, isPending: updateBlogLoading } = useUpdateBlog();

  const [editModalData, setEditModalData] = useState(null);
  const [isCreateBlogModalOpen, setIsCreateBlogModalOpen] = useState(false);
  const [blogIdToDelete, setBlogIdToDelete] = useState(null);

  // @ Handlers:
  const handleToggleModal = () => {
    setIsCreateBlogModalOpen((prev) => !prev);
    setEditModalData({});
  };

  const handleEditBlog = (blogId) => {
    const blogData = allBlogsData.data.find((blog) => blog._id === blogId);
    setEditModalData(blogData);
    setIsCreateBlogModalOpen(true);
  };

  const handleCloseConfirmDeleteModal = () => {
    setBlogIdToDelete(null);
  };

  const deleteSubmitHandler = async () => {
    await deleteBlog(blogIdToDelete);
    handleCloseConfirmDeleteModal();
  };

  const handleDelete = (blogId) => {
    setBlogIdToDelete(blogId);
  };

  const handleBlogCreateAndUpdate = async (values) => {
    const formData = new FormData();
    const existingData = { ...editModalData };

    if (existingData?._id) {
      if (existingData?.banner && !(existingData?.banner instanceof File)) {
        existingData.banner = await urlToFileObj(existingData?.banner);
      }
    }

    if (
      !existingData?._id ||
      existingData?.title?.trim().toLowerCase() !== values?.title?.trim()?.toLowerCase()
    ) {
      const title = values?.title?.trim()?.toLowerCase();
      formData.append("title", title);
    }

    if (
      !existingData?._id ||
      existingData?.author?.trim().toLowerCase() !== values?.authorName?.trim().toLowerCase()
    ) {
      formData.append("author", values?.authorName);
    }

    if (!existingData?._id || existingData?.readTime !== values?.readTime) {
      formData.append("readTime", values?.readTime);
    }

    if (!existingData?._id || existingData?.category !== values?.category) {
      formData.append("category", values?.category);
    }

    if (!existingData?._id || haveArraysChanged(existingData?.tags, values?.tags)) {
      formData.append("tags", JSON.stringify(values?.tags));
    }

    if (!existingData?._id || existingData?.description !== values?.description) {
      formData.append("description", values?.description);
    }

    if (
      values?.banner instanceof File &&
      (!existingData?.banner ||
        values?.banner.name !== existingData?.banner.name ||
        values?.banner.size !== existingData?.banner.size)
    ) {
      formData.append("banner", values?.banner);
    }
    if (!existingData?._id && values?.uploadedImages?.length) {
      formData.append("images", JSON.stringify(values.uploadedImages));
    }

    if (existingData._id) {
      if (values?.newlyUploadedImage?.length) {
        formData.append("images", JSON.stringify(values.newlyUploadedImage));
      }

      const assetsFromDB = existingData?.assets?.length
        ? existingData?.assets?.map((img) => img.assetUrl)
        : [];

      const imagesToBeDelete = findNonCommonItems(assetsFromDB, values?.uploadedImages);

      if (imagesToBeDelete?.length) {
        formData.append("imagesToBeDelete", JSON.stringify(imagesToBeDelete));
      }
    }

    let response = null;
    if (existingData?._id) {
      if (isFormDataEmpty(formData)) {
        return ErrorService.sendWarnMessage("No fields to updated");
      }
      response = await updateBlog({
        body: formData,
        blogId: existingData._id,
      });
    } else {
      response = await createBlog(formData);
    }
    return response;
  };
  const getBlogBySearch = (blog) => {
    setBlogName(blog)
  };
  return (
    <CommonLayout
      title="Blogs"
      searchPlaceholder="Search blog"
      searchHandler={getBlogBySearch}
      buttonHandler={handleToggleModal}
      apiEndPoint="/blog/get-all-blogs"
    >
      {isCreateBlogModalOpen && (
        <AdminBlogModal
          initialData={editModalData}
          isOpen={isCreateBlogModalOpen}
          modalTitle={editModalData?._id ? "Edit Blog Details" : "Add Blog"}
          handleClose={handleToggleModal}
          handleModalSubmit={handleBlogCreateAndUpdate}
          isLoading={createBlogLoading || updateBlogLoading}
        />
      )}
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!blogIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteBlogLoading}
      />
      <StyledDataGrid
        rows={allBlogsData.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allBlogsData.totalCount || 0}
        loading={allBlogsLoading}
        handleEdit={handleEditBlog}
        handleDelete={handleDelete}
      />
    </CommonLayout>
  );
}

export default AdminBlog;
