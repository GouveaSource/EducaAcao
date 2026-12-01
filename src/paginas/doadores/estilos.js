import { TextField } from "@mui/material";
import { styled } from "@mui/material/styles";

export const CampoPesquisa = styled(TextField)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  "& .MuiOutlinedInput-root": {
    backgroundColor: theme.palette.background.paper,
  },
}));
