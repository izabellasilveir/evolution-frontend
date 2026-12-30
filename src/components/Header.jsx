import Logo from "../assets/logo.png";
import "../index.css";
import { ShoppingBag } from "lucide-react";

function Header() {
  return (
    <>
      <header className="container cabecalho">
        <img src={Logo} alt="evolution" className="logo"></img>
        <div className="menu">
          <nav className="navegador">
            <a href="#">Produto</a>
            <a href="#">Ajuda</a>
            <a href="#">Acompanhar Pedido</a>
            <a className="botao-carrinho" href="#">
              <ShoppingBag size={20} strokeWidth={1.8} />
              <span>Carrinho</span>
            </a>

            <button className="botao-menu"></button>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
