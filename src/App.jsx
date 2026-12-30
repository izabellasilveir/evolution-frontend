import { useEffect, useState } from "react";
import Logo from "./assets/logo.png";
import ImageBack from "./assets/cena.svg";
import "./index.css";
import { ShoppingBag } from "lucide-react";

const API_URL = "/products.json";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState("Tudo");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Erro ao buscar produtos");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const categories = [
    "Tudo",
    "Setup",
    "Tabuleiros",
    "Animes",
    "Filmes",
    "Colecionáveis",
  ];

  const filteredProducts =
    category === "Tudo"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <>
      <div className="topo">
        <header className="container cabecalho">
          <img src={Logo} alt="evolution" className="logo"></img>
          <div className="menu">
            <nav>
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
        <section className="container hero">
          <div className="hero__texto">
            <h1 className="titulo-grande">
              Para o seu setup, sua estante ou a sua coleção!
            </h1>
            <p className="texto-grande">
              Uma loja de produtos geek com estoque real. Pague com Pix ou
              cartão e receba em casa.
            </p>
            <a className="botao" href="#">
              Ver produtos
            </a>
          </div>
          <img className="hero__cena" src={ImageBack} alt="" />
        </section>
      </div>

      <section className="container produtos">
        <div className="produtos__topo">
          <h2>Escolha o que vai levar</h2>
          <div className="filtro">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "ativo" : ""}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item === "Tudo" ? "Tudo" : item}
              </button>
            ))}
          </div>
        </div>
        <div className="vitrine">
          {loading && <p>Carregando produtos</p>}
          {error && <p>Não foi possível carregar os produtos</p>}
          {!loading && !error && filteredProducts.length === 0 && (
            <p>Nenhum produto encontrado.</p>
          )}

          {!loading &&
            filteredProducts.map((product) => (
              <article className="produto" key={product.id}>
                <div class="produto__imagem">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-card_image"
                  />
                </div>
                <button class="botao botao--suave">
                  Adicionar no carrinho
                </button>
                <div className="produto__detalhes">
                  <h3>{product.name}</h3>
                  <p class="produto__preco">R$ {product.price}</p>
                </div>
              </article>
            ))}
        </div>
      </section>
      <section class="como-comprar">
        <div class="container">
          <div>
            <h2>Do carrinho à sua casa, tudo pelo site</h2>
            <ol class="passos">
              <li>
                <h3>Monte o carrinho</h3>
                <p>
                  O estoque aparece em cada produto, então você só pede o que
                  existe.
                </p>
              </li>
              <li>
                <h3>Pague com Pix ou cartão</h3>
                <p>
                  Informe o endereço, escolha como pagar e finalize a compra
                  aqui mesmo.
                </p>
              </li>
              <li>
                <h3>Acompanhe a entrega</h3>
                <p>
                  Com o pagamento aprovado, a gente prepara o envio e atualiza o
                  andamento.
                </p>
              </li>
            </ol>
          </div>
          <article class="pedido">
            <div class="pedido__topo">
              <h3>Pedido 0042</h3>
              <span class="apoio">30 de dezembro</span>
            </div>
            <dl class="valores">
              <div>
                <dt>Kit de dados de RPG</dt>
                <dd>R$ 64,00</dd>
              </div>
              <div>
                <dt>Caneca vida extra</dt>
                <dd>R$ 49,00</dd>
              </div>
              <div>
                <dt>Frete</dt>
                <dd>R$ 18,90</dd>
              </div>
              <div class="total">
                <dt>Total</dt>
                <dd>R$ 131,90</dd>
              </div>
            </dl>
            <ol class="etapas">
              <li class="feita">Pagamento aprovado</li>
              <li class="atual">Preparando envio</li>
              <li>Enviado</li>
              <li>Entregue</li>
            </ol>
          </article>
        </div>
      </section>
      <section class="container duvidas">
        <h2>Antes de comprar</h2>
        <dl>
          <div>
            <dt>Quais são as formas de pagamento?</dt>
            <dd>
              Pix, cartão de crédito e boleto. Você paga no site, ao finalizar a
              compra.
            </dd>
          </div>
          <div>
            <dt>Quando a compra é confirmada?</dt>
            <dd>
              Quando o pagamento é aprovado. Na mesma hora, os itens saem do
              estoque e a gente começa a preparar o envio.
            </dd>
          </div>
          <div>
            <dt>Como sei em que pé está o pedido?</dt>
            <dd>
              Use o número do pedido em
              <a class="link" href="#">
                Acompanhar pedido
              </a>{" "}
              para ver a etapa atual.
            </dd>
          </div>
        </dl>
      </section>
      <footer class="rodape">
        <div class="container">
          <a class="marca" href="#">
            <img src={Logo} alt="evolution" className="logo" />
          </a>
          <nav>
            <a href="#">Produtos</a>
            <a href="#">Ajuda</a>
            <a href="#">Acompanhar pedido</a>
            <a href="#">Contato</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export default App;
