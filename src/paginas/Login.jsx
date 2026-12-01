import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { api } from "../servicos/api";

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
      navigate("/doadores", { replace: true });
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        px: 2,
        bgcolor: "background.default",
      }}
    >
      <Paper
        component="form"
        onSubmit={enviar}
        sx={{ width: "100%", maxWidth: 420, p: { xs: 3, sm: 4 } }}
      >
        <Typography variant="h5" color="primary.main" fontWeight={800} textAlign="center">
          EducaAcao
        </Typography>
        <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mt: 1, mb: 3 }}>
          Entre para acessar o sistema
        </Typography>
        {erro && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {erro}
          </Alert>
        )}
        <TextField
          fullWidth
          label="E-mail"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          margin="normal"
          required
          autoComplete="email"
        />
        <TextField
          fullWidth
          label="Senha"
          type={mostrarSenha ? "text" : "password"}
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          margin="normal"
          required
          autoComplete="current-password"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={mostrarSenha ? "Ocultar senha" : "Visualizar senha"}
                    onClick={() => setMostrarSenha((valor) => !valor)}
                    edge="end"
                  >
                    {mostrarSenha ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={carregando}
          sx={{ mt: 3 }}
        >
          {carregando ? <CircularProgress size={24} color="inherit" /> : "Entrar"}
        </Button>
      </Paper>
    </Box>
  );
}
