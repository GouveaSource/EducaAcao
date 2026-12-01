import { Box, Paper, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

export const PaginaConteudo = styled(Box)({
  width: "100%",
  minWidth: 0,
});

export const CabecalhoPagina = styled(Stack)(({ theme }) => ({
  justifyContent: "space-between",
  alignItems: "center",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    alignItems: "stretch",
  },
}));

export const TituloPagina = styled(Typography)(({ theme }) => ({
  margin: 0,
  color: theme.palette.common.black,
  fontFamily: theme.typography.brand,
  fontSize: theme.typography.pxToRem(36),
  fontWeight: 400,
  lineHeight: 1.15,
  [theme.breakpoints.down("sm")]: {
    fontSize: theme.typography.pxToRem(30),
  },
}));

export const DescricaoPagina = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.5),
  color: theme.palette.text.primary,
  fontSize: theme.typography.pxToRem(14),
  lineHeight: 1.5,
}));

export const CartaoVazio = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 16,
  backgroundColor: theme.palette.background.paper,
  textAlign: "center",
}));

export const CartaoFormulario = styled(Paper)(({ theme }) => ({
  width: "100%",
  maxWidth: 760,
  padding: theme.spacing(6.5),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 20,
  backgroundColor: theme.palette.background.paper,
  boxShadow: "none",
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
    borderRadius: 14,
  },
}));
