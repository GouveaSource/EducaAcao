import { ListItemIcon, ListItemText, Typography, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import PeopleIcon from "@mui/icons-material/People";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import ListAltIcon from "@mui/icons-material/ListAlt";
import CategoryIcon from "@mui/icons-material/Category";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LogoutIcon from "@mui/icons-material/Logout";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../servicos/api";
import {
  AreaConteudo,
  BarraMobile,
  BotaoMenuMobile,
  BotaoSairPainel,
  ConteudoApp,
  EstadoServico,
  EstruturaApp,
  IdentificacaoPainel,
  LinkNavegacao,
  ListaNavegacao,
  MarcaPainel,
  PainelNavegacao,
  RodapeNavegacao,
  UsuarioPainel,
} from "./LayoutEstilos";

const navegacao = [
  { texto: "Dashboard", caminho: "/dashboard", icone: <DashboardIcon /> },
  { texto: "Nova Doação", caminho: "/doacoes/nova", icone: <VolunteerActivismIcon /> },
  { texto: "Doadores", caminho: "/doadores", icone: <PeopleIcon /> },
  { texto: "Usuários", caminho: "/usuarios", icone: <ManageAccountsIcon /> },
  { texto: "Doações", caminho: "/doacoes", icone: <ListAltIcon /> },
  { texto: "Categorias", caminho: "/categorias", icone: <CategoryIcon /> },
  { texto: "Itens", caminho: "/itens", icone: <Inventory2Icon /> },
];

export default function Layout() {
  const tema = useTheme();
  const pequeno = useMediaQuery(tema.breakpoints.down("md"));
  const [menuAberto, setMenuAberto] = useState(false);
  const [saude, setSaude] = useState(null);
  const localizacao = useLocation();
  const navigate = useNavigate();
  const usuario = api.obterUsuario();
  const navegacaoDisponivel = navegacao.filter(
    (item) => item.caminho !== "/usuarios" || usuario?.perfil === "coordenador",
  );

  useEffect(() => {
    setMenuAberto(false);
  }, [localizacao.pathname]);

  useEffect(() => {
    api
      .verificarSaude()
      .then((dados) => setSaude(dados))
      .catch(() => setSaude({ status: "unavailable", database: "disconnected" }));
  }, []);

  function sair() {
    api.logout();
    navigate("/login", { replace: true });
  }

  function estaSelecionado(caminho) {
    if (caminho === "/doacoes/nova") {
      return (
        localizacao.pathname === caminho || /^\/doacoes\/\d+\/editar$/.test(localizacao.pathname)
      );
    }

    return localizacao.pathname === caminho;
  }

  const menu = (
    <>
      <MarcaPainel>
        <IdentificacaoPainel>
          <FavoriteBorderIcon fontSize="small" />
          <span>PAINEL</span>
        </IdentificacaoPainel>
        <Typography
          component="div"
          sx={{
            paddingLeft: 0.5,
            color: "background.paper",
            fontFamily: "brand",
            fontSize: 16,
            fontWeight: 600,
            lineHeight: 1.05,
          }}
        >
          EducaAção
          <br />
          Solidária
        </Typography>
      </MarcaPainel>

      <ListaNavegacao component="nav" aria-label="Navegação principal">
        {navegacaoDisponivel.map((item) => (
          <LinkNavegacao
            key={item.caminho}
            component={NavLink}
            to={item.caminho}
            selected={estaSelecionado(item.caminho)}
          >
            <ListItemIcon>{item.icone}</ListItemIcon>
            <ListItemText primary={item.texto} />
          </LinkNavegacao>
        ))}
      </ListaNavegacao>

      <RodapeNavegacao>
        <UsuarioPainel>
          <Typography className="nome-usuario" component="p">
            {usuario?.nome || "Usuário"}
          </Typography>
          <Typography className="funcao-usuario" component="p">
            EducaAção Solidária
          </Typography>
          <EstadoServico>
            API: {saude?.status === "ok" ? "conectada" : "fora do ar"} · Banco:{" "}
            {saude?.database === "connected" ? "conectado" : "indisponível"}
          </EstadoServico>
        </UsuarioPainel>
        <BotaoSairPainel onClick={sair} aria-label="Sair do sistema">
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Sair" />
        </BotaoSairPainel>
      </RodapeNavegacao>
    </>
  );

  return (
    <EstruturaApp>
      <PainelNavegacao
        variant={pequeno ? "temporary" : "permanent"}
        open={!pequeno || menuAberto}
        onClose={() => setMenuAberto(false)}
        ModalProps={{ keepMounted: true }}
      >
        {menu}
      </PainelNavegacao>
      <ConteudoApp>
        <BarraMobile>
          <BotaoMenuMobile aria-label="Abrir menu" onClick={() => setMenuAberto(true)} edge="start">
            <MenuIcon />
          </BotaoMenuMobile>
          <Typography variant="h6" sx={{ fontFamily: "brand", fontWeight: 600 }}>
            EducaAção Solidária
          </Typography>
        </BarraMobile>
        <AreaConteudo component="main">
          <Outlet />
        </AreaConteudo>
      </ConteudoApp>
    </EstruturaApp>
  );
}
