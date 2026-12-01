import { Box, Drawer, IconButton, ListItemButton, Stack, Toolbar } from "@mui/material";
import { styled } from "@mui/material/styles";

export const EstruturaApp = styled(Box)({
  display: "flex",
  minHeight: "100vh",
  width: "100%",
});

export const PainelNavegacao = styled(Drawer)(({ theme }) => ({
  width: 260,
  flexShrink: 0,
  "& .MuiDrawer-paper": {
    width: 260,
    boxSizing: "border-box",
    padding: theme.spacing(2.5, 2.5, 2),
    color: theme.palette.common.white,
    backgroundColor: theme.palette.primary.main,
    border: 0,
  },
  [theme.breakpoints.down("md")]: {
    "& .MuiDrawer-paper": {
      width: 280,
    },
  },
}));

export const MarcaPainel = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1, 0, 2.5),
  borderBottom: `1px solid ${theme.palette.primary.light}55`,
}));

export const IdentificacaoPainel = styled(Stack)(({ theme }) => ({
  flexDirection: "row",
  alignItems: "center",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(0.75),
  color: theme.palette.secondary.main,
  fontSize: theme.typography.pxToRem(12),
  fontWeight: 300,
  letterSpacing: "0.04em",
}));

export const ListaNavegacao = styled(Stack)(({ theme }) => ({
  gap: theme.spacing(1),
  marginTop: "clamp(56px, 20vh, 132px)",
}));

export const LinkNavegacao = styled(ListItemButton)(({ theme }) => ({
  minHeight: 38,
  padding: theme.spacing(0.75, 1.25),
  borderRadius: theme.shape.borderRadius,
  color: theme.palette.primary.contrastText,
  fontSize: theme.typography.pxToRem(14),
  fontWeight: 600,
  "& .MuiListItemIcon-root": {
    minWidth: 29,
    color: "inherit",
  },
  "&:hover": {
    backgroundColor: "rgba(242, 238, 231, 0.1)",
  },
  "&.Mui-selected": {
    color: theme.palette.background.paper,
    backgroundColor: theme.palette.secondary.dark,
    "&:hover": {
      backgroundColor: theme.palette.secondary.dark,
    },
  },
}));

export const RodapeNavegacao = styled(Box)(({ theme }) => ({
  marginTop: "auto",
  paddingTop: theme.spacing(2),
}));

export const UsuarioPainel = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1.5, 0),
  borderTop: `1px solid ${theme.palette.primary.light}55`,
  color: theme.palette.secondary.light,
  "& .nome-usuario": {
    overflow: "hidden",
    color: theme.palette.common.white,
    fontSize: theme.typography.pxToRem(13),
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  "& .funcao-usuario": {
    marginTop: theme.spacing(0.25),
    fontSize: theme.typography.pxToRem(10),
  },
  "& .estado-api": {
    marginTop: theme.spacing(0.5),
    fontSize: theme.typography.pxToRem(10),
  },
}));

export const BotaoSairPainel = styled(ListItemButton)(({ theme }) => ({
  minHeight: 36,
  marginTop: theme.spacing(1),
  padding: theme.spacing(0.75, 0.5),
  borderRadius: theme.shape.borderRadius,
  color: theme.palette.secondary.light,
  "& .MuiListItemIcon-root": {
    minWidth: 30,
    color: "inherit",
  },
  "&:hover": {
    color: theme.palette.common.white,
    backgroundColor: "rgba(242, 238, 231, 0.1)",
  },
}));

export const ConteudoApp = styled(Box)(({ theme }) => ({
  display: "flex",
  flex: "1 1 auto",
  minWidth: 0,
  minHeight: "100vh",
  flexDirection: "column",
  backgroundColor: theme.palette.background.default,
}));

export const BarraMobile = styled(Toolbar)(({ theme }) => ({
  display: "none",
  minHeight: 58,
  paddingInline: theme.spacing(2),
  color: theme.palette.common.white,
  backgroundColor: theme.palette.primary.main,
  [theme.breakpoints.down("md")]: {
    display: "flex",
  },
}));

export const BotaoMenuMobile = styled(IconButton)(({ theme }) => ({
  marginRight: theme.spacing(1),
  color: theme.palette.common.white,
}));

export const AreaConteudo = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: 1480,
  marginInline: "auto",
  padding: "52px 56px",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(4, 3),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(3, 2),
  },
}));

export const EstadoServico = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0, 0, 1),
  color: theme.palette.secondary.light,
  fontSize: theme.typography.pxToRem(10),
  lineHeight: 1.5,
}));
