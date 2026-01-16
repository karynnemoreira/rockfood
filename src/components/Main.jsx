import { useState } from "react";

function Main() {
  const [imagem, setImagem] = useState(
    "https://icon-library.com/images/hamburger.ico.ico"
  );
  const [nome, setNome] = useState("X.Tudo");
  const [preco, setPreco] = useState(23.99);

  //Arrow function:  const nomeDaFuncao = () => {}

  const trocarImagem = () => {
    setImagem("https://cdn-icons-png.flaticon.com/256/5965/5965330.png");
  };

const trocarNome = () => {
  setNome("Sorvete")
}

  return (
    <main>
      <section>
        {/* <article>
          <img
            src="https://www.tendaatacado.com.br/dicas/wp-content/webp-express/webp-images/uploads/2022/06/como-fazer-batata-frita-topo.jpg.webp"
            alt=""
          />
          <h2>Batata Frita</h2>
          <h3>R$: 20,00</h3>
        </article> */}

        <article>
          <img src={imagem} alt="" />
          <h2> {nome} </h2>
          <h3> R$ {preco} </h3>

          <button onClick={trocarImagem}> Trocar Imagem</button>
          <button onClick={trocarNome}> Trocar Nome</button>

          <button onClick={ ()=>{setPreco(11.47)}  }>  Trocar Preço</button>

        </article>
      </section>
    </main>
  );
}
export default Main;
