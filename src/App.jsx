import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "./componentes/Layout";
import Doadores from "./paginas/doadores/Doadores";
import NovaDoacao from "./paginas/nova-doacao/NovaDoacao";
import Doacoes from "./paginas/doacoes/Doacoes";
import Categorias from "./paginas/categorias/Categorias";
import Itens from "./paginas/itens/Itens";
import Login from "./paginas/login/Login";
import Dashboard from "./paginas/dashboard/Dashboard";
import Usuarios from "./paginas/usuarios/Usuarios";
import {
  logout,
  obterExpiracaoToken,
  obterToken,
  obterUsuario,
  verificarAutenticacao,
} from "./servicos/api";

function RotaPrivada({ children }) {
  return verificarAutenticacao() ? children : <Navigate to="/login" replace />;
}

function RotaPublica({ children }) {
  return verificarAutenticacao() ? <Navigate to="/dashboard" replace /> : children;
}

function RotaCoordenador({ children }) {
  return obterUsuario()?.perfil === "coordenador" ? children : <Navigate to="/doadores" replace />;
}

export default function App() {
  const navigate = useNavigate();
  const [alteracaoSessao, setAlteracaoSessao] = useState(0);

  useEffect(() => {
    function atualizarSessao(event) {
      if (
        event.type === "educacao:sessao-alterada" ||
        event.key === null ||
        event.key === "educacao_token" ||
        event.key === "educacao_usuario"
      ) {
        setAlteracaoSessao((valor) => valor + 1);
        if (!verificarAutenticacao()) {
          logout();
          if (window.location.hash !== "#/login") {
            navigate("/login", { replace: true });
          }
        }
      }
    }

    window.addEventListener("storage", atualizarSessao);
    window.addEventListener("educacao:sessao-alterada", atualizarSessao);
    return () => {
      window.removeEventListener("storage", atualizarSessao);
      window.removeEventListener("educacao:sessao-alterada", atualizarSessao);
    };
  }, [navigate]);

  useEffect(() => {
    const token = obterToken();
    if (!token) return undefined;

    const expiracao = obterExpiracaoToken();
    if (!verificarAutenticacao() || expiracao === null) {
      logout();
      return undefined;
    }

    const tempoRestante = expiracao - Date.now();
    if (tempoRestante <= 0) {
      logout();
      return undefined;
    }

    const temporizador = window.setTimeout(
      () => {
        if (obterExpiracaoToken() <= Date.now()) {
          logout();
        } else {
          setAlteracaoSessao((valor) => valor + 1);
        }
      },
      Math.min(tempoRestante, 2_147_483_647),
    );

    return () => window.clearTimeout(temporizador);
  }, [alteracaoSessao, navigate]);

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <RotaPublica>
            <Login />
          </RotaPublica>
        }
      />
      <Route
        element={
          <RotaPrivada>
            <Layout />
          </RotaPrivada>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/doadores" element={<Doadores />} />
        <Route path="/doacoes/nova" element={<NovaDoacao />} />
        <Route path="/doacoes/:id/editar" element={<NovaDoacao />} />
        <Route path="/doacoes" element={<Doacoes />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/itens" element={<Itens />} />
        <Route
          path="/usuarios"
          element={
            <RotaCoordenador>
              <Usuarios />
            </RotaCoordenador>
          }
        />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
