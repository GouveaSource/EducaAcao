import { Chip, Stack } from "@mui/material";
import { styled } from "@mui/material/styles";

export const FiltrosHistorico = styled(Stack)(({ theme }) => ({
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(1.5),
  "& .MuiTextField-root": {
    width: 120,
  },
  "& .MuiOutlinedInput-root": {
    minHeight: 34,
    backgroundColor: theme.palette.background.input,
    fontSize: theme.typography.pxToRem(12),
  },
  "& .MuiInputLabel-root": {
    fontSize: theme.typography.pxToRem(12),
  },
}));

export const EtiquetaCategoria = styled(Chip)(({ theme }) => ({
  height: 22,
  fontSize: theme.typography.pxToRem(10),
  "&.categoria-livro": {
    color: "#264631",
    backgroundColor: "#edf3ef",
  },
  "&.categoria-roupa": {
    color: "#4b6091",
    backgroundColor: "#eef1f7",
  },
  "&.categoria-padrao": {
    color: "#ad6722",
    backgroundColor: "#faf1e8",
  },
}));
