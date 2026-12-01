import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

export const FormularioItem = styled(Box)(({ theme }) => ({
  "& .MuiDialogTitle-root": {
    paddingBottom: theme.spacing(1),
  },
}));
