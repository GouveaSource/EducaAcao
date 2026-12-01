import { useEffect, useMemo, useState } from "react";
import { Box, Button, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useNavigate } from "react-router-dom";
import { api } from "../../servicos/api";
import { formatarData } from "../../utils/formatadores";
import { Carregando, Mensagem } from "../../componentes/Feedback";
import BaseTable from "../../componentes/BaseTable";
import { CabecalhoPagina, PaginaConteudo, TituloPagina } from "../../componentes/EstilosPagina";
import { EtiquetaCategoria, FiltrosHistorico } from "./estilos";

export default function Doacoes() {
  const navegar = useNavigate();
  const [doacoes, setDoacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [dataInicial, setDataInicial] = useState("");
  const [dataFinal, setDataFinal] = useState("");

  useEffect(() => {
    api
      .listarDoacoes()
      .then(setDoacoes)
      .catch((error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, []);

  const doacoesFiltradas = useMemo(
    () =>
      doacoes.filter((doacao) => {
        const data = String(doacao.data_doacao ?? "").slice(0, 10);
        return (!dataInicial || data >= dataInicial) && (!dataFinal || data <= dataFinal);
      }),
    [doacoes, dataInicial, dataFinal],
  );

  const linhas = useMemo(
    () =>
      doacoesFiltradas.map((doacao) => {
        const primeiroItem = doacao.itens?.[0];
        return {
          id: doacao.id_doacao,
          id_doacao: doacao.id_doacao,
          data_doacao: doacao.data_doacao,
          nome_doador: doacao.nome_doador,
          descricao: doacao.descricao || "—",
          item: primeiroItem
            ? `${primeiroItem.nome || "Item"}${doacao.itens.length > 1 ? ` + ${doacao.itens.length - 1}` : ""}`
            : "—",
          categoria: primeiroItem?.categoria || "—",
          quantidade: Number(primeiroItem?.quantidade) || 0,
        };
      }),
    [doacoesFiltradas],
  );

  const quantidadeDoacoes = doacoesFiltradas.length;
  const colunas = [
    {
      field: "data_doacao",
      headerName: "DATA",
      minWidth: 105,
      flex: 0.7,
      valueFormatter: (value) => formatarData(value),
    },
    {
      field: "nome_doador",
      headerName: "DOADOR",
      minWidth: 160,
      flex: 1.1,
    },
    {
      field: "descricao",
      headerName: "DESCRIÇÃO",
      minWidth: 190,
      flex: 1.4,
    },
    {
      field: "item",
      headerName: "ITEM",
      minWidth: 140,
      flex: 1,
    },
    {
      field: "categoria",
      headerName: "CATEGORIA",
      minWidth: 140,
      flex: 0.9,
      renderCell: ({ value }) => {
        const tipo = /livro/i.test(value)
          ? "categoria-livro"
          : /uniforme|roupa/i.test(value)
            ? "categoria-roupa"
            : "categoria-padrao";
        return <EtiquetaCategoria className={tipo} label={value} size="small" />;
      },
    },
    {
      field: "quantidade",
      headerName: "QTD.",
      width: 90,
      align: "left",
      headerAlign: "left",
    },
    {
      field: "detalhes",
      headerName: "DETALHES",
      width: 100,
      align: "center",
      headerAlign: "center",
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Tooltip title="Editar detalhes da doação">
          <IconButton
            aria-label={`Ver detalhes da doação de ${row.nome_doador}`}
            onClick={() => navegar(`/doacoes/${row.id_doacao}/editar`)}
            size="small"
          >
            <ChevronRightIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  return (
    <PaginaConteudo>
      <CabecalhoPagina direction={{ xs: "column", sm: "row" }} spacing={2}>
        <Box>
          <TituloPagina>Histórico de Doações</TituloPagina>
          <Typography color="text.secondary">
            {carregando
              ? "Consultando..."
              : `${quantidadeDoacoes.toString().padStart(2, "0")} ${
                  quantidadeDoacoes === 1 ? "doação registrada" : "doações registradas"
                }`}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navegar("/doacoes/nova")}
        >
          Nova doação
        </Button>
      </CabecalhoPagina>
      <FiltrosHistorico>
        <TextField
          label="De"
          type="date"
          size="small"
          value={dataInicial}
          onChange={(event) => setDataInicial(event.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          inputProps={{ "aria-label": "Data inicial" }}
        />
        <TextField
          label="Até"
          type="date"
          size="small"
          value={dataFinal}
          onChange={(event) => setDataFinal(event.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          inputProps={{ "aria-label": "Data final" }}
        />
      </FiltrosHistorico>
      <Mensagem tipo="error" texto={erro} />
      {carregando ? (
        <Carregando texto="Carregando doações..." />
      ) : linhas.length === 0 ? (
        <Mensagem
          tipo="info"
          texto={
            doacoes.length === 0
              ? "Nenhuma doação foi registrada."
              : "Nenhuma doação encontrada neste período."
          }
        />
      ) : (
        <BaseTable rows={linhas} getRowId={(linha) => linha.id} columns={colunas} />
      )}
    </PaginaConteudo>
  );
}
