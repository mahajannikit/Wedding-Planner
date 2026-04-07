/* eslint-disable react/no-danger */
/* eslint-disable no-nested-ternary */
import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Chip,
  IconButton,
  MenuItem,
  Modal,
  Paper,
  Select,
  Stack,
  Switch,
} from "@mui/material";
import { Close, Delete, Edit } from "@mui/icons-material";
import { chipStatusColor } from "@src/lib/constants/status";
import { transformImagePath } from "@src/utils/commonFn";
import DOMPurify from "isomorphic-dompurify";
import { shouldDisableField } from "@src/components/Admin/AdminQuestions/AdminQuestions";

import { styles } from "./styledDatagrid.styles";

function StyledDataGrid({
  rows,
  columns,
  setPaginationModel,
  rowCount,
  page,
  loading,
  onRowClick,
  paginationModel,
  handleEdit,
  handleDelete,
  handleStatusChange,
  ...rest
}) {
  // Enhance columns with a renderCell method for action columns
  const [previewImage, setPreviewImage] = useState(null);
  const handleSetPreview = (preview) => {
    setPreviewImage(preview);
  };
  const enhancedColumns = columns.map((column) => {
    if (column.action) {
      return {
        ...column,
        renderCell: (params) => (
          <Stack direction="row" spacing={1} alignItems="center">
            {!column.hideEdit && (
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(params.id);
                }}
                color="primary"
              >
                <Edit />
              </IconButton>
            )}
            {column.isToggleDelete && !column.isSelectOption ? (
              <Switch
                checked={!!params.value}
                onChange={() => {
                  handleDelete(params.id, params.value);
                }}
                onClick={(e) => e.stopPropagation()}
                inputProps={{ "aria-label": "controlled" }}
              />
            ) : column.isSelectOption ? (
              <Select
                size="small"
                value={params.row.activeStatus || ""}
                onChange={(event) => {
                  event.stopPropagation();
                  handleStatusChange(params.id, event.target.value);
                }}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            ) : (
              !shouldDisableField(params?.row?.questionCategory) && (
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(params.id);
                  }}
                  color="primary"
                >
                  <Delete />
                </IconButton>
              )
            )}
          </Stack>
        ),
        sortable: false,
        filterable: false,
      };
    }

    if (column.status) {
      return {
        ...column,
        renderCell: (params) => {
          const status = params.value;
          return <Chip label={status} color={chipStatusColor[status]} />;
        },
        sortable: false,
      };
    }
    if (column.showImage) {
      return {
        ...column,
        renderCell: (params) => (
          <Box css={styles.imageBox} onClick={() => handleSetPreview(params.value)}>
            <img src={transformImagePath(params.value)} alt={params.value} />
          </Box>
        ),
        sortable: false,
      };
    }
    if (column.parseHTML) {
      return {
        ...column,
        renderCell: (params) => {
          const sanitizedContent = DOMPurify.sanitize(params.value);
          return (
            <span
              dangerouslySetInnerHTML={{
                __html: `${sanitizedContent.substring(0, 20)}...`,
              }}
            />
          );
        },
        sortable: false,
      };
    }
    return { flex: 1, ...column };
  });

  return (
    <Paper elevation={3} sx={{ width: "100%" }}>
      <DataGrid
        css={styles.datagrid}
        pagination
        autoHeight
        rows={rows}
        columns={enhancedColumns}
        rowCount={rowCount}
        onRowClick={onRowClick}
        loading={loading}
        pageSizeOptions={[5, 10, 25]}
        page={page}
        selectionModel={[]}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        getRowId={(row) => row._id}
        {...rest}
      />
      <Modal
        open={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        css={styles.modalWrapper}
      >
        <Box css={styles.modalContainer}>
          <img src={transformImagePath(previewImage)} alt="Preview" />

          <IconButton onClick={() => setPreviewImage(null)} css={styles.closePreviewModalBtn}>
            <Close />
          </IconButton>
        </Box>
      </Modal>
    </Paper>
  );
}

export default React.memo(StyledDataGrid);
