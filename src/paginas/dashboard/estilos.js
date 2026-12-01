import { Paper, TextField, styled } from "@mui/material";

export const ControlesPeriodo = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(3),
}));

export const FiltroPeriodo = styled(TextField)(({ theme }) => ({
  width: 120,
  "& .MuiOutlinedInput-root": {
    minHeight: 40,
    backgroundColor: theme.palette.background.input,
    fontSize: theme.typography.pxToRem(13),
  },
  "& .MuiInputLabel-root": {
    fontSize: theme.typography.pxToRem(13),
  },
}));

export const ResumoPeriodo = styled("p")(({ theme }) => ({
  margin: 0,
  color: theme.palette.text.primary,
  fontSize: theme.typography.pxToRem(14),
  [theme.breakpoints.down("sm")]: {
    flexBasis: "100%",
  },
}));

export const CartoesCategoria = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(4.75),
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: theme.spacing(1.5),
  },
}));

export const CartaoCategoria = styled(Paper)(({ theme }) => ({
  display: "flex",
  minHeight: 156,
  flexDirection: "column",
  alignItems: "flex-start",
  padding: theme.spacing(2),
  border: 0,
  borderRadius: 18,
  boxShadow: "none",
  "&.verde .icone-categoria": {
    color: "#264631",
    backgroundColor: "#eef3ef",
  },
  "&.laranja .icone-categoria": {
    color: "#c67c2a",
    backgroundColor: "#f8f2eb",
  },
  "&.azul .icone-categoria": {
    color: "#5b6fa3",
    backgroundColor: "#f0f2f6",
  },
}));

export const IconeCategoria = styled("div")({
  display: "grid",
  width: 44,
  height: 44,
  borderRadius: 9,
  placeItems: "center",
  "& img": {
    display: "block",
    width: 26,
    height: 26,
  },
});

export const ValorCategoria = styled("div")(({ theme }) => ({
  marginTop: "auto",
  color: theme.palette.common.black,
  fontSize: theme.typography.pxToRem(26),
  lineHeight: 1.15,
}));

export const RotuloCategoria = styled("div")(({ theme }) => ({
  color: theme.palette.common.black,
  fontSize: theme.typography.pxToRem(12),
  lineHeight: 1.35,
}));

export const PainelGrafico = styled(Paper)(({ theme }) => ({
  width: "100%",
  maxWidth: 1012,
  minHeight: 300,
  marginInline: "auto",
  padding: theme.spacing(4, 5),
  border: 0,
  borderRadius: 20,
  boxShadow: "none",
  "& .titulo-grafico": {
    marginBottom: theme.spacing(3),
    textAlign: "center",
    fontSize: theme.typography.pxToRem(14),
    fontWeight: 400,
  },
  "& .grafico-vazio": {
    display: "grid",
    minHeight: 205,
    placeItems: "center",
    textAlign: "center",
  },
  [theme.breakpoints.down("sm")]: {
    minHeight: 270,
    padding: theme.spacing(3, 2),
    borderRadius: 16,
    "& .titulo-grafico": {
      fontSize: theme.typography.pxToRem(12),
    },
  },
}));

export const GraficoDistribuicao = styled("div")(({ theme }) => ({
  display: "grid",
  height: 205,
  gridTemplateColumns: "34px minmax(0, 1fr)",
  gap: theme.spacing(1.5),
  [theme.breakpoints.down("sm")]: {
    height: 190,
    gridTemplateColumns: "26px minmax(0, 1fr)",
    gap: theme.spacing(0.75),
  },
}));

export const GraficoEixo = styled("div")({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  paddingBottom: 28,
});

export const RotuloEixo = styled("span")(({ theme }) => ({
  color: theme.palette.text.disabled,
  fontSize: theme.typography.pxToRem(10),
  lineHeight: 1,
  textAlign: "right",
}));

export const GraficoPlot = styled("div")(({ theme }) => ({
  position: "relative",
  display: "flex",
  minWidth: 0,
  alignItems: "stretch",
  justifyContent: "flex-start",
  gap: theme.spacing(2),
  padding: "8px 0 28px",
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

export const GraficoGrade = styled("span")(({ theme }) => ({
  position: "absolute",
  right: 0,
  left: 0,
  borderTop: `1px dashed ${theme.palette.divider}`,
  pointerEvents: "none",
}));

export const LinhaGrafico = styled("div")(({ theme }) => ({
  zIndex: 1,
  display: "flex",
  width: "min(90px, 22%)",
  minWidth: 45,
  height: "100%",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: theme.spacing(1),
  "& > span": {
    width: "100%",
    overflow: "hidden",
    color: theme.palette.text.disabled,
    fontSize: theme.typography.pxToRem(9),
    textAlign: "center",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
}));

export const GraficoValor = styled("span")(({ theme }) => ({
  display: "block",
  width: 32,
  minHeight: 2,
  borderRadius: "8px 8px 0 0",
  backgroundColor: theme.palette.primary.dark,
  "div:nth-of-type(3n + 2) &": {
    backgroundColor: "#c67c2a",
  },
  "div:nth-of-type(3n) &": {
    backgroundColor: "#5b6fa3",
  },
  [theme.breakpoints.down("sm")]: {
    width: 25,
  },
}));
