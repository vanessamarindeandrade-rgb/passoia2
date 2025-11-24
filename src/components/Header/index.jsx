import "./header.css";
import logo from "../../assets/passoia.png";
import icon from "../../assets/icon.png";
function Header(){
    return(
        <header>
            <img src={logo} alt="logo marca da pagina"></img>
            <img id="menu" src={icon} alt="icone de um menu"></img>
            <ul>
                <li>LOOKS</li>
                <li>LANÇAMENTOS</li>
                <li>NOVIDADES</li>
            </ul>
           
        </header>
    )
}

export default Header