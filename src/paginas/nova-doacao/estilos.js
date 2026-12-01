import { Stack } from "@mui/material";
import { styled } from "@mui/material/styles";

export const LinhaItem = styled(Stack)(({ theme }) => ({
  alignItems: "center",
  [theme.breakpoints.down("sm")]: {
    alignItems: "stretch",
  },
}));
