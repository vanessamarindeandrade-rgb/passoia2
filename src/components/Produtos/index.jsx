import "./produtos.css"
import cardLabios from "../../assets/card-labios.png";
import cardOlhos from "../../assets/card-olhos.png";
import cardRosto from "../../assets/card-rosto.png";
import cardTendencia from "../../assets/card-tendencia.png";
function Produtos() {
    return (
      <section className="produtos">
        <h2>LOOKS E DICAS DE MAQUIAGEM</h2>
        <figure>
          <img src={cardLabios} alt="Imagem de produto" />
          <img src={cardOlhos} alt="Imagem de produto" />
          <img src={cardRosto} alt="Imagem de produto" />
          <img src={cardTendencia} alt="Imagem de produto" />
        </figure>
      </section>
    );
}

export default Produtos