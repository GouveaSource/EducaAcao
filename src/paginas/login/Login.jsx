import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { api } from "../../servicos/api";
import {
  BotaoEntrar,
  CampoLogin,
  CampoRotulo,
  ContadorLogin,
  FormularioLogin,
  PainelLogin,
  PainelMarca,
  TextoMarca,
  TituloLogin,
  TituloMarca,
  TelaLogin,
} from "./estilos";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function enviar(event) {
    event.preventDefault();
    if (carregando) return;

    if (!email.trim() || !senha) {
      setErro("Informe o e-mail e a senha.");
      return;
    }

    setErro("");
    setCarregando(true);
    try {
      await api.login(email, senha);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <TelaLogin>
      <PainelMarca component="section" aria-label="EducaAção Solidária">
        <img
          className="decoracao decoracao--grande"
          src="/figma/login-ellipse-large.svg"
          alt=""
          aria-hidden="true"
        />
        <img
          className="decoracao decoracao--meio"
          src="/figma/login-ellipse-small.svg"
          alt=""
          aria-hidden="true"
        />
        <img
          className="decoracao decoracao--inferior"
          src="/figma/login-ellipse-small.svg"
          alt=""
          aria-hidden="true"
        />
        <img
          className="decoracao decoracao--capelo"
          src="/figma/login-graduation-cap.svg"
          alt=""
          aria-hidden="true"
        />

        <TextoMarca>
          <Box className="identificacao-marca">
            <img src="/figma/login-heart.svg" alt="" aria-hidden="true" />
            <Typography component="span">SISTEMA DE DOAÇÕES</Typography>
          </Box>
          <TituloMarca component="h1">
            EducaAção
            <br />
            Solidária
          </TituloMarca>
          <Typography component="p" className="descricao-marca">
            Gerenciamento de doações para fortalecer a educação de quem mais precisa.
          </Typography>
        </TextoMarca>

        <ContadorLogin component="p">© 2026 EducaAção Solidária</ContadorLogin>
      </PainelMarca>

      <PainelLogin component="main">
        <FormularioLogin component="form" onSubmit={enviar}>
          <TituloLogin component="h2">Bem-vindo de volta</TituloLogin>
          <Typography component="p" className="subtitulo-login">
            Acesse o painel de coordenação
          </Typography>

          {erro && (
            <Alert severity="error" className="erro-login">
              {erro}
            </Alert>
          )}

          <Box className="grupo-campo">
            <CampoRotulo component="label" htmlFor="login-email">
              E-mail
            </CampoRotulo>
            <TextField
              id="login-email"
              sx={CampoLogin}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              fullWidth
              autoComplete="email"
            />
          </Box>

          <Box className="grupo-campo grupo-senha">
            <CampoRotulo component="label" htmlFor="login-password">
              Senha
            </CampoRotulo>
            <TextField
              id="login-password"
              sx={CampoLogin}
              type={mostrarSenha ? "text" : "password"}
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              required
              fullWidth
              autoComplete="current-password"
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={mostrarSenha ? "Ocultar senha" : "Visualizar senha"}
                        onClick={() => setMostrarSenha((valor) => !valor)}
                        edge="end"
                        size="small"
                      >
                        {mostrarSenha ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Button
            type="submit"
            sx={BotaoEntrar}
            variant="contained"
            fullWidth
            disabled={carregando}
          >
            {carregando ? <CircularProgress size={22} color="inherit" /> : "Entrar"}
          </Button>
          <Typography component="p" className="esqueci-senha">
            Esqueceu a senha?
          </Typography>
        </FormularioLogin>
      </PainelLogin>
    </TelaLogin>
  );
}
