/* eslint-disable indent */
import StyledDataGrid from "@src/components/Global/DataGrid/StyledDatagrid";
import { useMemo, useState } from "react";
import { useError } from "@src/hooks/useError";
import {
  useCreateQuestion,
  useDeleteQuestion,
  useGetAllQuestions,
  useUpdateQuestion,
} from "@src/services/api/question.service";

import { hasArrayOfObjectsChanged, haveArraysChanged, toTitleCase } from "@src/utils/commonFn";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";

import CommonLayout from "../Common/CommonLayout";
import DialogBox from "../Common/DialogBox/DialogBox";
import AdminQuestionModal from "../AdminModal/AdminQuestionFilterModal";

const initialPaginationModel = {
  page: 0,
  pageSize: 10,
};

export function shouldDisableField(questionCategory) {
  if (questionCategory === QUESTION_CATEGORY.MAIN_SERVICES) {
    return true;
  }
  return false;
}

function AdminQuestions({ questions, error, totalCount }) {
  useError(error);
  const columns = useMemo(
    () => [
      { field: "_id", headerName: "ID", flex: 0 },
      { field: "questionLabel", headerName: "Question", flex: 1 },
      {
        field: "questionCategory",
        headerName: "Question Category",
        flex: 1,
        valueGetter: (params) => toTitleCase(params.row.questionCategory?.replaceAll("_", " ")),
      },
      { field: "answerType", headerName: "Answer Type", flex: 1 },
      {
        field: "options",
        headerName: "Answer Options",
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
        valueGetter: (params) => {
          const uniqueCategories = new Set();
          const uniqueSubCategories = new Set();

          params?.row?.vendorCategoryData?.forEach((category) => {
            uniqueCategories.add(category?.categoryName.trim());
            if (category?.subCategory) {
              uniqueSubCategories.add(category?.subCategory?.subCategoryName?.trim());
            }
          });

          const result = Array.from(uniqueCategories).concat(Array.from(uniqueSubCategories));

          if (result.length > 0) {
            return result.join(", ");
          }
          return "No Vendor Category Found";
        },
      },
      {
        field: "action",
        headerName: "Actions",
        action: true,
      },
    ],
    []
  );
  const [vendorCategoryName, setVendorCategoryName] = useState("");
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [editModalData, setEditModalData] = useState({});
  const [questionIdToDelete, setQuestionIdToDelete] = useState(null);
  const [paginationModel, setPaginationModel] = useState(initialPaginationModel);

  const { data: allQuestionsData, isFetching: allQuestionsLoading } = useGetAllQuestions(
    {
      limit: paginationModel.pageSize,
      page: paginationModel.page + 1,
      searchTerm: vendorCategoryName,
    },
    {
      data: questions,
      totalCount,
    },
    paginationModel
  );

  const { mutateAsync: deleteQuestion, isPending: deleteQuestionLoading } = useDeleteQuestion();

  const { mutateAsync: createQuestion, isPending: createQuestionLoading } = useCreateQuestion();

  const { mutateAsync: updateQuestion, isPending: updateQuestionLoading } = useUpdateQuestion();

  const handleToggleModal = () => {
    setOpenCreateModal((prev) => !prev);
    setEditModalData({});
  };

  const handleEditQuestion = (id) => {
    const dataToEdit = allQuestionsData?.data?.find((item) => item._id === id);
    setEditModalData({
      label: dataToEdit?.questionLabel,
      type: dataToEdit?.answerType,
      ...dataToEdit,
    });
    setOpenCreateModal(() => true);
  };

  const handleCloseConfirmDeleteModal = () => {
    setQuestionIdToDelete(null);
  };

  const deleteSubmitHandler = async () => {
    deleteQuestion(questionIdToDelete);
    handleCloseConfirmDeleteModal();
  };

  const handleDelete = (questionId) => {
    setQuestionIdToDelete(questionId);
  };

  const handleModalSubmit = async (data) => {
    const payload = {};

    if (!editModalData._id || editModalData?.label !== data.label) {
      payload.questionLabel = data.label;
    }

    if (!editModalData._id || editModalData?.type !== data.type) {
      payload.answerType = data.type;
    }
    if (!editModalData._id || editModalData?.questionCategory !== data.questionCategory) {
      payload.questionCategory = data.questionCategory;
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
    } else {
      payload.options = data.options;
      payload.vendorCategoriesIds = data.vendorCategoriesIds;
    }

    let response = null;

    if (editModalData?._id && Object.keys(payload).length > 0) {
      if (Object.keys(payload).length > 0) {
        response = await updateQuestion({
          body: payload,
          questionId: editModalData?._id,
        });
      }
    }

    if (!editModalData?._id) {
      response = await createQuestion(payload);
    }

    return response;
  };

  const searchQuestionByVendorCategory = (name) => {
    setVendorCategoryName(name);
  };
  return (
    <CommonLayout
      title="Questions"
      searchPlaceholder="Search question"
      searchHandler={searchQuestionByVendorCategory}
      buttonHandler={handleToggleModal}
      apiEndPoint="/question/get-all-questions"
    >
      {openCreateModal && (
        <AdminQuestionModal
          initialData={editModalData}
          isOpen={openCreateModal}
          modalTitle={editModalData?._id ? "Edit Question" : "Add Question"}
          handleModalClose={() => setOpenCreateModal(false)}
          submitDataToParentHandler={handleModalSubmit}
          isLoading={createQuestionLoading || updateQuestionLoading}
        />
      )}

      <DialogBox
        title="Are you sure want to delete it?"
        open={!!questionIdToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={deleteSubmitHandler}
        loading={deleteQuestionLoading}
      />
      <StyledDataGrid
        rows={allQuestionsData?.data || []}
        columns={columns}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        rowCount={allQuestionsData?.totalCount || 0}
        loading={allQuestionsLoading}
        handleEdit={handleEditQuestion}
        handleDelete={handleDelete}
        paginationMode="server"
      />
    </CommonLayout>
  );
}

export default AdminQuestions;
