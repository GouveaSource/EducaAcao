import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

export const TelaLogin = styled(Box)(({ theme }) => ({
  display: "flex",
  minHeight: "100vh",
  "@supports (min-height: 100svh)": {
    minHeight: "100svh",
  },
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.paper,
  fontFamily: theme.typography.fontFamily,
  [theme.breakpoints.down("sm")]: {
    display: "block",
  },
}));

export const PainelMarca = styled(Box)(({ theme }) => ({
  position: "relative",
  flex: "0 0 41.39%",
  minHeight: "100vh",
  "@supports (min-height: 100svh)": {
    minHeight: "100svh",
  },
  overflow: "hidden",
  color: theme.palette.common.white,
  backgroundColor: theme.palette.primary.main,
  "& .decoracao": {
    position: "absolute",
    display: "block",
    pointerEvents: "none",
  },
  "& .decoracao--grande": {
    top: -112,
    right: -194,
    width: 400,
    height: 400,
  },
  "& .decoracao--meio": {
    top: "40.2%",
    right: 33,
    width: 200,
    height: 200,
  },
  "& .decoracao--inferior": {
    bottom: -25,
    left: -15,
    width: 150,
    height: 150,
  },
  "& .decoracao--capelo": {
    top: "59.8%",
    left: "24.7%",
    width: 280,
    height: 280,
  },
  "& .identificacao-marca": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.875),
    minHeight: 24,
    fontSize: theme.typography.pxToRem(12),
    fontWeight: 300,
    lineHeight: 1,
  },
  "& .identificacao-marca img": {
    display: "block",
    width: 24,
    height: 24,
  },
  "& .descricao-marca": {
    maxWidth: 310,
    margin: theme.spacing(4.75, 0, 0),
    fontSize: theme.typography.pxToRem(15),
    fontWeight: 300,
    lineHeight: 1.4,
  },
  [theme.breakpoints.down("md")]: {
    flexBasis: "40%",
    "& .decoracao--meio": {
      right: -70,
    },
    "& .decoracao--capelo": {
      left: "8%",
      width: 220,
      height: 220,
    },
    "& .descricao-marca": {
      marginTop: theme.spacing(2.25),
      fontSize: theme.typography.pxToRem(13),
    },
  },
  [theme.breakpoints.down("sm")]: {
    minHeight: 290,
    "& .decoracao--grande": {
      top: -160,
      right: -238,
      width: 320,
      height: 320,
    },
    "& .decoracao--meio": {
      top: "auto",
      right: 20,
      bottom: -105,
      width: 150,
      height: 150,
    },
    "& .decoracao--inferior, & .decoracao--capelo": {
      display: "none",
    },
    "& .descricao-marca": {
      maxWidth: 280,
      marginTop: theme.spacing(1.25),
      fontSize: theme.typography.pxToRem(13),
    },
  },
}));

export const TextoMarca = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 1,
  padding: "76px 40px 100px clamp(36px, 5.9vw, 88px)",
  [theme.breakpoints.down("md")]: {
    padding: "56px 24px 90px clamp(28px, 5vw, 40px)",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "26px 28px 68px",
  },
}));

export const TituloMarca = styled(Typography)(({ theme }) => ({
  margin: "51px 0 0",
  fontFamily: theme.typography.brand,
  fontSize: "clamp(36px, 3.34vw, 48px)",
  fontWeight: 600,
  lineHeight: 1.25,
  letterSpacing: "-0.035em",
  [theme.breakpoints.down("md")]: {
    marginTop: theme.spacing(5.75),
    fontSize: "clamp(32px, 5vw, 40px)",
  },
  [theme.breakpoints.down("sm")]: {
    marginTop: theme.spacing(3.125),
    fontSize: 36,
    lineHeight: 1.08,
  },
}));

export const ContadorLogin = styled(Typography)(({ theme }) => ({
  position: "absolute",
  zIndex: 1,
  right: 16,
  bottom: 63,
  left: 16,
  margin: 0,
  textAlign: "center",
  fontSize: theme.typography.pxToRem(12),
  fontWeight: 300,
  lineHeight: 1.5,
  [theme.breakpoints.down("sm")]: {
    right: 28,
    bottom: 16,
    left: 28,
    textAlign: "left",
  },
}));

export const PainelLogin = styled(Box)(({ theme }) => ({
  display: "grid",
  flex: 1,
  minWidth: 0,
  minHeight: "100vh",
  "@supports (min-height: 100svh)": {
    minHeight: "100svh",
  },
  padding: theme.spacing(6, 3),
  placeItems: "center",
  backgroundColor: theme.palette.background.paper,
  "& .subtitulo-login": {
    margin: 0,
    textAlign: "center",
    fontSize: theme.typography.pxToRem(16),
    lineHeight: "25px",
  },
  "& .erro-login": {
    marginTop: theme.spacing(2.5),
  },
  "& .grupo-campo": {
    marginTop: theme.spacing(7.625),
  },
  "& .grupo-senha": {
    marginTop: theme.spacing(4.25),
  },
  "& .esqueci-senha": {
    margin: theme.spacing(1, 0, 0),
    textAlign: "center",
    fontSize: theme.typography.pxToRem(14),
    lineHeight: "20px",
  },
  [theme.breakpoints.down("md")]: {
    "& .grupo-campo": {
      marginTop: theme.spacing(5.75),
    },
    "& .grupo-senha": {
      marginTop: theme.spacing(2.5),
    },
  },
  [theme.breakpoints.down("sm")]: {
    minHeight: "calc(100vh - 290px)",
    "@supports (min-height: 100svh)": {
      minHeight: "calc(100svh - 290px)",
    },
    padding: theme.spacing(4.75, 3, 6.75),
    "& .grupo-campo": {
      marginTop: theme.spacing(4.375),
    },
    "& .grupo-senha": {
      marginTop: theme.spacing(2.5),
    },
    "& .esqueci-senha": {
      fontSize: theme.typography.pxToRem(12),
    },
  },
}));

export const FormularioLogin = styled(Box)(({ theme }) => ({
  width: "min(100%, 324px)",
  transform: "translateY(48px)",
  [theme.breakpoints.down("md")]: {
    transform: "translateY(24px)",
  },
  [theme.breakpoints.down("sm")]: {
    transform: "none",
  },
}));

export const TituloLogin = styled(Typography)(({ theme }) => ({
  margin: 0,
  textAlign: "center",
  fontFamily: theme.typography.brand,
  fontSize: 32,
  fontWeight: 400,
  lineHeight: 1.25,
  [theme.breakpoints.down("sm")]: {
    fontSize: 29,
  },
}));

export const CampoRotulo = styled(Typography)(({ theme }) => ({
  display: "block",
  margin: "0 0 7px 5px",
  fontSize: theme.typography.pxToRem(16),
  fontWeight: 400,
  lineHeight: "19px",
  [theme.breakpoints.down("sm")]: {
    fontSize: theme.typography.pxToRem(14),
  },
}));

export const CampoLogin = (theme) => ({
  "& .MuiOutlinedInput-root": {
    height: 40,
    padding: "0 10px",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.input,
    fontFamily: theme.typography.fontFamily,
    fontSize: theme.typography.pxToRem(14),
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(0, 0, 0, 0.3)",
  },
  "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.primary.light,
  },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
  },
  "& .MuiInputBase-input": {
    padding: "8px 0",
  },
  "& .MuiInputAdornment-root": {
    marginLeft: theme.spacing(0.5),
  },
  "& .MuiIconButton-root": {
    color: theme.palette.text.secondary,
  },
});

export const BotaoEntrar = (theme) => ({
  height: 40,
  marginTop: theme.spacing(4),
  border: "1px solid rgba(0, 0, 0, 0.3)",
  borderRadius: theme.shape.borderRadius,
  color: theme.palette.common.white,
  backgroundColor: theme.palette.primary.main,
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.pxToRem(16),
  fontWeight: 600,
  lineHeight: 1,
  textTransform: "none",
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
  },
  "&.Mui-disabled": {
    color: theme.palette.common.white,
    backgroundColor: theme.palette.primary.light,
  },
});
