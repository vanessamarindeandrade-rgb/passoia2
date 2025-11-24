import"./novidades.css";

function Novidades({imagem,alt}){
    return (
        <section className="novidades">
            <h1>NOVIDADES PARA VOCÊ</h1>
            <img src={imagem} alt={"alt"} />
        </section>
    )
}
export default Novidades;

