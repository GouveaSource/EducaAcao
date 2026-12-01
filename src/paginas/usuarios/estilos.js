import { Chip, TextField, styled } from "@mui/material";

export const BuscaUsuarios = styled(TextField)(({ theme }) => ({
  width: "min(100%, 260px)",
  "& .MuiOutlinedInput-root": {
    minHeight: 40,
    backgroundColor: theme.palette.background.input,
    fontSize: theme.typography.pxToRem(12),
  },
  "& input": {
    paddingBlock: theme.spacing(1),
  },
}));

export const TabelaUsuarios = styled("div")(({ theme }) => ({
  width: "100%",
  maxWidth: 1012,
  marginInline: "auto",
  "& .MuiDataGrid-root": {
    borderRadius: 24,
  },
  "& .MuiDataGrid-columnHeaders": {
    minHeight: "44px !important",
    maxHeight: "44px !important",
  },
  "& .MuiDataGrid-columnHeaderTitle": {
    fontSize: theme.typography.pxToRem(10),
    fontWeight: 500,
  },
  "& .MuiDataGrid-cell": {
    fontSize: theme.typography.pxToRem(11),
  },
  "& .MuiDataGrid-footerContainer": {
    minHeight: 48,
  },
  "& .MuiTablePagination-displayedRows": {
    margin: 0,
    fontSize: theme.typography.pxToRem(10),
  },
  [theme.breakpoints.down("sm")]: {
    "& .MuiDataGrid-root": {
      borderRadius: 16,
    },
  },
}));

export const NomeUsuario = styled("div")(({ theme }) => ({
  display: "flex",
  minWidth: 0,
  alignItems: "center",
  gap: theme.spacing(2),
  fontSize: theme.typography.pxToRem(11),
  fontWeight: 500,
  "& .MuiAvatar-root": {
    width: 32,
    height: 32,
    flexShrink: 0,
    color: theme.palette.common.white,
    backgroundColor: "rgba(42, 85, 66, 0.54)",
    fontSize: theme.typography.pxToRem(10),
  },
  "& .MuiTypography-root": {
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
}));

export const PerfilUsuario = styled(Chip)(({ theme }) => ({
  height: 22,
  color: "#264631",
  backgroundColor: "#92aa8f",
  fontSize: theme.typography.pxToRem(10),
  "& .MuiChip-icon": {
    marginLeft: theme.spacing(0.75),
    marginRight: -theme.spacing(0.5),
  },
  "& img": {
    display: "block",
  },
}));
