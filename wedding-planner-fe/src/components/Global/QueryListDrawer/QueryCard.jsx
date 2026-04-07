import { Delete } from "@mui/icons-material";
import { Card, CardContent, IconButton, Stack, Typography } from "@mui/material";
import { formatPrice } from "@src/utils/commonFn";
import { styles } from "./queryList.styles";
import StyledPara from "../Mui/StyledPara";
import StyledChip from "../Mui/StyledChip";

function QueryCard({ query, handleDelete }) {
  const deleteQuery = () => {
    handleDelete(query?._id);
  };
  return (
    <Card elevation={4}>
      <CardContent css={styles.cardContent}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={2}>
            <Stack justifyContent="flex-start" alignItems="flex-start">
              <StyledChip label={query?.categoryData.categoryName} customStyles={styles.tag} />
              <Typography variant="h5" color="primary.light2" textTransform="capitalize">
                {query?.businessName}
              </Typography>
              <StyledPara variant="p6" opacity="0.6">
                {query?.categoryData[0]?.categoryName}
              </StyledPara>
            </Stack>
            <Typography variant="h5" lineHeight={1} color="primary.light2">
              {formatPrice(query?.mainServicePrice || 0)}/day
            </Typography>
          </Stack>
          <Stack>
            <IconButton css={styles.closeButton} onClick={deleteQuery}>
              <Delete />
            </IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default QueryCard;
