const produtos = [
  {
    nome: "Camiseta ZAYNE Preta",
    preco: "R$ 129,90",
    imagem: "assets/camisa1.png"
  },
  {
    nome: "Camiseta ZAYNE Branca",
    preco: "R$ 129,90",
    imagem: "assets/camisa2.png"
  },
  {
    nome: "Camiseta ZAYNE Cinza",
    preco: "R$ 129,90",
    imagem: "assets/camisa3.png"
  }
];

const lista = document.getElementById("lista-produtos");

produtos.forEach(produto => {
  const div = document.createElement("div");
  div.classList.add("produto");

  div.innerHTML = `
    <img src="${produto.imagem}">
    <h3>${produto.nome}</h3>
    <p>${produto.preco}</p>
    <button onclick="comprar('${produto.nome}')">Comprar</button>
  `;

  lista.appendChild(div);
});

function comprar(nome) {
  const numero = "5511999999999"; // depois você troca
  const mensagem = `Olá, tenho interesse em ${nome}`;
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}