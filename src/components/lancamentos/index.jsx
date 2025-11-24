// hooks são funçoes especiais do react;
//useState controla os estados de algo na interface
import { useState } from "react";
import "./lancamentos.css";

//IMPORT DAS IMAGENS:
import vermelho from "../../assets/rosto-vermelho.png";
import azul from "../../assets/rosto-azul.png";
import marrom from "../../assets/rosto-marrom.png";
import rose from "../../assets/rosto-nude.png";

import botaolilas from "../../assets/lilas.png";
import botaomarrom from "../../assets/marrom.png";
import botaovermelho from "../../assets/vermelho.png";
import botaonude from "../../assets/nude.png";

import gloss from "../../assets/gloss.png";
import batomBala from "../../assets/batom-bala.png";
import batomLiquido from "../../assets/batom-liquido.png";
import estrelas from "../../assets/estrelas.png";

function Lancamentos() {
  //estado inicial
  //cor a variavel inicial, setCor a função atualizadora
  const [cor, setCor] = useState(vermelho);

  return (
    <section>
      <h2>APROVEITE OS LANÇAMENTOS E TESTE OS PRODUTOS</h2>
      <div className="lancamentos">
        <div className="container-lancamentos">
          <figure>
            <img src={gloss} alt="batons" />
            <img src={batomBala} alt="battons nudes" />
            <img src={batomLiquido} alt="batoes mates" />
          </figure>
        </div>

        <img className="modelo" src={cor} alt="Modelo usando o batom" />

        <section className="logica">
          <img src={estrelas} alt="estrelas" />
          <h4>Matte Premium</h4>
          <p>Cores disponível</p>
          <div className="btn">
            <button
              onClick={() => {
                setCor(azul);
              }}
            >
              <img src={botaolilas} alt="lilas" />
            </button>
            <button onClick={() => setCor(vermelho)}>
              <img src={botaovermelho} alt="vermelho" />
            </button>
            <button onClick={() => setCor(marrom)}>
              <img src={botaomarrom} alt="marrom" />
            </button>
            <button
              onClick={() => {
                setCor(rose);
              }}
            >
              <img src={botaonude} alt="nude" />
            </button>
          </div>
          <h4>Descrição</h4>
          <p>
            O Batom Matte possui uma fórmula inovadora desenvolvida para
            entregar o máximo de cor na primeira aplicação com um deslize suave
            e macio. Tem acabamento matte aveludado e manteiga de manga que
            ajuda a hidratar e a proteger os lábios contra ressecamento. Ajuda
            na hidratação dos lábios, textura fina e macia que não pesa nos
            lábios.
          </p>
        </section>
      </div>
    </section>
  );
}

export default Lancamentos;