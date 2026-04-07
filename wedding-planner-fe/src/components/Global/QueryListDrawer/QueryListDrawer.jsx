import { Button, Divider, Drawer, IconButton, Stack, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { COLORS } from "@src/lib/constants/colors";
import { styles } from "./queryList.styles";
import QueryCard from "./QueryCard";
import StyledPara from "../Mui/StyledPara";

function QueryListDrawer({
  isOpen,
  toggleDrawer,
  queryList,
  deleteFromList,
  clearQueryList,
  loading,
  raiseQuery,
}) {
  return (
    <Drawer anchor="right" open={isOpen} onClose={toggleDrawer}>
      <Stack spacing={2} css={styles.drawerWrapper} role="presentation" onKeyDown={toggleDrawer}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          css={styles.HeadingWrapper}
        >
          <Typography variant="h4">Enquiry List</Typography>
          <IconButton onClick={toggleDrawer} css={styles.closeButton}>
            <Close />
          </IconButton>
        </Stack>
        <Divider />
        <Stack spacing={2} css={styles.queryListWrapper}>
          {queryList?.length > 0 && (
            <StyledPara variant="p5" opacity="0.8" color={COLORS.GLOBAL.GRAY_60}>
              Total Enquiries: {queryList?.length}
            </StyledPara>
          )}
          {queryList?.length ? (
            queryList.map((query) => (
              <QueryCard key={query._id} query={query} handleDelete={deleteFromList} />
            ))
          ) : (
            <Typography variant="h5" textAlign="center" color={COLORS.GLOBAL.GRAY_60}>
              No Enquiries Added.
            </Typography>
          )}
        </Stack>
        {/* Action buttons */}
        {queryList?.length ? (
          <>
            <Divider />
            <Stack direction="row" spacing={1} css={styles.buttonStack}>
              <Button variant="outlined" fullWidth onClick={clearQueryList} disabled={loading}>
                Clear List
              </Button>
              <Button variant="contained" fullWidth onClick={raiseQuery} disabled={loading}>
                Send Enquiries
              </Button>
            </Stack>
          </>
        ) : null}
      </Stack>
    </Drawer>
  );
}

export default QueryListDrawer;
