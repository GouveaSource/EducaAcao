import { useEffect, useMemo, useState } from "react";
import { Box, MenuItem, Typography } from "@mui/material";
import { api } from "../../servicos/api";
import { Carregando, Mensagem } from "../../componentes/Feedback";
import {
  CabecalhoPagina,
  DescricaoPagina,
  PaginaConteudo,
  TituloPagina,
} from "../../componentes/EstilosPagina";
import {
  CartaoCategoria,
  CartoesCategoria,
  ControlesPeriodo,
  FiltroPeriodo,
  GraficoDistribuicao,
  GraficoEixo,
  GraficoGrade,
  GraficoPlot,
  GraficoValor,
  IconeCategoria,
  LinhaGrafico,
  PainelGrafico,
  ResumoPeriodo,
  RotuloCategoria,
  RotuloEixo,
  ValorCategoria,
} from "./estilos";

const meses = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const categoriasVisuais = [
  { termo: /livro/i, icone: "/figma/dashboard/livros.svg", cor: "verde" },
  { termo: /uniforme|roupa|vestuário/i, icone: "/figma/dashboard/uniformes.svg", cor: "azul" },
];

function extrairAnoMes(data) {
  const texto = String(data ?? "").slice(0, 10);
  const correspondencia = /^(\d{4})-(\d{2})-\d{2}$/.exec(texto);
  if (!correspondencia) return null;

  return {
    ano: Number(correspondencia[1]),
    mes: Number(correspondencia[2]),
  };
}

function contarItens(doacoes) {
  return doacoes.reduce(
    (total, doacao) =>
      total + (doacao.itens ?? []).reduce((soma, item) => soma + Number(item.quantidade || 0), 0),
    0,
  );
}

function obterVisualCategoria(nome) {
  const visual = categoriasVisuais.find(({ termo }) => termo.test(nome));
  if (visual) return visual;
  return { icone: "/figma/dashboard/itens.svg", cor: "laranja" };
}

export default function Dashboard() {
  const hoje = new Date();
  const [doacoes, setDoacoes] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [mes, setMes] = useState(hoje.getMonth() + 1);
  const [ano, setAno] = useState(hoje.getFullYear());
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    Promise.all([api.listarDoacoes(), api.listarCategorias()])
      .then(([listaDoacoes, listaCategorias]) => {
        setDoacoes(listaDoacoes);
        setCategorias(listaCategorias);

        const datas = listaDoacoes
          .map((doacao) => extrairAnoMes(doacao.data_doacao))
          .filter(Boolean)
          .sort((a, b) => b.ano - a.ano || b.mes - a.mes);
        if (datas.length > 0) {
          setAno(datas[0].ano);
          setMes(datas[0].mes);
        }
      })
      .catch((errorCarregamento) => setErro(errorCarregamento.message))
      .finally(() => setCarregando(false));
  }, []);

  const anosDisponiveis = useMemo(() => {
    const anos = new Set([new Date().getFullYear(), ano]);
    doacoes.forEach((doacao) => {
      const periodo = extrairAnoMes(doacao.data_doacao);
      if (periodo) anos.add(periodo.ano);
    });
    return [...anos].sort((a, b) => b - a);
  }, [doacoes, ano]);

  const doacoesDoPeriodo = useMemo(
    () =>
      doacoes.filter((doacao) => {
        const periodo = extrairAnoMes(doacao.data_doacao);
        return periodo?.ano === ano && periodo.mes === mes;
      }),
    [doacoes, ano, mes],
  );

  const distribuicao = useMemo(() => {
    const quantidades = new Map();
    doacoesDoPeriodo.forEach((doacao) => {
      doacao.itens?.forEach((item) => {
        const categoria = item.categoria || "Sem categoria";
        quantidades.set(
          categoria,
          (quantidades.get(categoria) || 0) + Number(item.quantidade || 0),
        );
      });
    });

    return categorias
      .map((categoria) => ({
        nome: categoria.nome,
        quantidade: quantidades.get(categoria.nome) || 0,
      }))
      .filter((categoria) => categoria.quantidade > 0)
      .sort((a, b) => b.quantidade - a.quantidade);
  }, [categorias, doacoesDoPeriodo]);

  const quantidadeTotal = contarItens(doacoesDoPeriodo);
  const maiorQuantidade = Math.max(...distribuicao.map((categoria) => categoria.quantidade), 0);
  const limiteGrafico = Math.max(20, Math.ceil(maiorQuantidade / 20) * 20);
  const divisoesGrafico = 4;

  return (
    <PaginaConteudo>
      <CabecalhoPagina direction={{ xs: "column", md: "row" }} spacing={2}>
        <Box>
          <TituloPagina>Dashboard</TituloPagina>
          <DescricaoPagina>Acompanhe as doações recebidas</DescricaoPagina>
        </Box>
      </CabecalhoPagina>

      <Mensagem tipo="error" texto={erro} />
      {carregando ? (
        <Carregando texto="Carregando dashboard..." />
      ) : (
        <>
          <ControlesPeriodo>
            <FiltroPeriodo
              select
              size="small"
              label="Mês"
              value={mes}
              onChange={(event) => setMes(Number(event.target.value))}
            >
              {meses.map((nomeMes, indice) => (
                <MenuItem key={nomeMes} value={indice + 1}>
                  {nomeMes}
                </MenuItem>
              ))}
            </FiltroPeriodo>
            <FiltroPeriodo
              select
              size="small"
              label="Ano"
              value={ano}
              onChange={(event) => setAno(Number(event.target.value))}
            >
              {anosDisponiveis.map((anoDisponivel) => (
                <MenuItem key={anoDisponivel} value={anoDisponivel}>
                  {anoDisponivel}
                </MenuItem>
              ))}
            </FiltroPeriodo>
            <ResumoPeriodo>
              {doacoesDoPeriodo.length} {doacoesDoPeriodo.length === 1 ? "doação" : "doações"} ·{" "}
              {quantidadeTotal} {quantidadeTotal === 1 ? "item" : "itens"} no total
            </ResumoPeriodo>
          </ControlesPeriodo>

          <CartoesCategoria>
            {distribuicao.map((categoria) => {
              const visual = obterVisualCategoria(categoria.nome);
              return (
                <CartaoCategoria key={categoria.nome} className={visual.cor}>
                  <IconeCategoria>
                    <img src={visual.icone} alt="" />
                  </IconeCategoria>
                  <ValorCategoria>{categoria.quantidade}</ValorCategoria>
                  <RotuloCategoria>{categoria.nome}</RotuloCategoria>
                </CartaoCategoria>
              );
            })}
          </CartoesCategoria>

          <PainelGrafico>
            <Typography component="h2" className="titulo-grafico">
              Distribuição por categoria - {meses[mes - 1]} {ano}
            </Typography>
            {distribuicao.length === 0 ? (
              <Box className="grafico-vazio">
                <Typography color="text.secondary">
                  Não há doações registradas neste período.
                </Typography>
              </Box>
            ) : (
              <GraficoDistribuicao
                role="img"
                aria-label={`Distribuição de ${quantidadeTotal} itens por categoria em ${meses[mes - 1]} de ${ano}`}
              >
                <GraficoEixo>
                  {Array.from({ length: divisoesGrafico + 1 }, (_, indice) => (
                    <RotuloEixo key={indice}>
                      {limiteGrafico - indice * (limiteGrafico / divisoesGrafico)}
                    </RotuloEixo>
                  ))}
                </GraficoEixo>
                <GraficoPlot>
                  {Array.from({ length: divisoesGrafico + 1 }, (_, indice) => (
                    <GraficoGrade
                      key={indice}
                      style={{ bottom: `${(indice / divisoesGrafico) * 100}%` }}
                    />
                  ))}
                  {distribuicao.map((categoria) => (
                    <LinhaGrafico key={categoria.nome}>
                      <GraficoValor
                        style={{
                          height: `${(categoria.quantidade / limiteGrafico) * 100}%`,
                        }}
                      />
                      <span>{categoria.nome}</span>
                    </LinhaGrafico>
                  ))}
                </GraficoPlot>
              </GraficoDistribuicao>
            )}
          </PainelGrafico>
        </>
      )}
    </PaginaConteudo>
  );
}
