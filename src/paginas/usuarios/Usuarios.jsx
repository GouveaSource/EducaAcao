import { useEffect, useMemo, useState } from "react";
import { Avatar, Box, Chip, InputAdornment, Typography } from "@mui/material";
import { api } from "../../servicos/api";
import BaseTable from "../../componentes/BaseTable";
import { Carregando, Mensagem } from "../../componentes/Feedback";
import {
  CabecalhoPagina,
  DescricaoPagina,
  PaginaConteudo,
  TituloPagina,
} from "../../componentes/EstilosPagina";
import { BuscaUsuarios, NomeUsuario, PerfilUsuario, TabelaUsuarios } from "./estilos";

const perfis = {
  coordenador: {
    nome: "Coordenador",
    icone: "/figma/usuarios/perfil-coordenador.svg",
  },
  voluntario: {
    nome: "Voluntário",
    icone: "/figma/usuarios/perfil-voluntario.svg",
  },
  administrador: {
    nome: "Administrador",
    icone: "/figma/usuarios/perfil-administrador.svg",
  },
};

function iniciais(nome) {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toLocaleUpperCase("pt-BR");
}

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    api
      .listarUsuarios()
      .then(setUsuarios)
      .catch((error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, []);

  const usuariosFiltrados = useMemo(() => {
    const termo = pesquisa.trim().toLocaleLowerCase("pt-BR");
    if (!termo) return usuarios;
    return usuarios.filter((usuario) => usuario.nome.toLocaleLowerCase("pt-BR").includes(termo));
  }, [pesquisa, usuarios]);

  const colunas = [
    {
      field: "nome",
      headerName: "NOME",
      minWidth: 220,
      flex: 1.1,
      renderCell: ({ value }) => (
        <NomeUsuario>
          <Avatar aria-hidden="true">{iniciais(value)}</Avatar>
          <Typography component="span">{value}</Typography>
        </NomeUsuario>
      ),
    },
    {
      field: "email",
      headerName: "E-MAIL",
      minWidth: 220,
      flex: 1.4,
    },
    {
      field: "perfil",
      headerName: "PERFIL",
      minWidth: 155,
      flex: 0.8,
      renderCell: ({ value }) => {
        const perfil = perfis[value];
        if (!perfil) return <PerfilUsuario label={value} />;

        return (
          <PerfilUsuario
            icon={<img src={perfil.icone} alt="" width="12" height="12" />}
            label={perfil.nome}
          />
        );
      },
    },
    {
      field: "ativo",
      headerName: "STATUS",
      minWidth: 110,
      flex: 0.6,
      renderCell: ({ value }) => (
        <Chip
          label={value ? "Ativo" : "Inativo"}
          size="small"
          className={value ? "status-ativo" : "status-inativo"}
        />
      ),
    },
  ];

  return (
    <PaginaConteudo>
      <CabecalhoPagina direction={{ xs: "column", md: "row" }} spacing={2}>
        <Box>
          <TituloPagina>Usuários</TituloPagina>
          <DescricaoPagina>
            {carregando
              ? "Carregando usuários..."
              : `${usuarios.length} usuário${usuarios.length === 1 ? "" : "s"} cadastrado${usuarios.length === 1 ? "" : "s"}`}
          </DescricaoPagina>
        </Box>
        <BuscaUsuarios
          placeholder="Busca por nome"
          value={pesquisa}
          onChange={(event) => setPesquisa(event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <img src="/figma/usuarios/busca.svg" alt="" />
                </InputAdornment>
              ),
            },
          }}
          inputProps={{ "aria-label": "Buscar usuário por nome" }}
        />
      </CabecalhoPagina>

      <Mensagem tipo="error" texto={erro} />
      {carregando ? (
        <Carregando texto="Carregando usuários..." />
      ) : (
        <TabelaUsuarios>
          <BaseTable
            rows={usuariosFiltrados}
            columns={colunas}
            getRowId={(usuario) => usuario.id_usuario}
          />
        </TabelaUsuarios>
      )}
    </PaginaConteudo>
  );
}
