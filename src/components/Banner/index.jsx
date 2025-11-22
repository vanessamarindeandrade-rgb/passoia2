import"./banner.scss";

function Banner({imagem,alt}){
    return (
        <section classname="banner">
            <img src={imagem} alt={alt} />
        </section>
    )
}
export default Banner
