// arquivo principal
import Header from "./components/Header";
import Banner from "./components/Banner";
import Lancamentos from "./components/lancamentos";
import Produtos from "./components/Produtos";
import Footer from "./components/Footer";
import bannerImg from "./assets/Banner.png";
import Novidades from "./components/Novidades";
import novidadesImg from "./assets/pinceis.png";

function App(){
  return (
    <>
    <Header />
    <Banner imagem={bannerImg}/>
    <Produtos />
   <Lancamentos/>
    <Novidades imagem={novidadesImg}/>
    <Footer/>
    </>
  );
}
export default App;
