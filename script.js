const Data = {
    produtos: [
    {
      id: 1,
      nome: "Caixa de Leite",
      preco: 20,
      categoria: "bebida",
      imagem: "",
      descricao: "Caixa de leite Longa Vida",
      emEstoque: true
    },
    {
      id: 2,
      nome: "iPhone 16 Pro Max",
      preco: 99999.90,
      categoria: "Celulares",
      imagem: "",
      descricao: "Smartphone Apple de última geração.",
      emEstoque: true
    }
    ]

};

// Data -> é meu objeto
// Produtos -> é meu array com varios objetos


const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-detail");

const searchInput = document.querySelector("#search"); // busca dentro do CSS

const categorySelect = document.querySelector("#category");

const btnRender = document.querySelector("#btnRender");

// Formatar o Preço:
function formatPrice(preco) {
  return preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}
//toLocaleString para formatar automaticamente

// Função parar criar os cards:

function createProductCard(produto) {

  // cria a div principal - createElement()
  const card = document.createElement("div");

  // adiciona classe
  card.classList.add("card");

  // setAttribute() - Cria atributo
  card.setAttribute("data-id", produto.id);

  // estilo do Card
  card.style.border = "1px solid #ccc";
  card.style.padding = "10px";
  card.style.borderRadius = "8px";
  card.style.background = "white";

  // pegar a Imagem
  const img = document.createElement("img");

  img.src = produto.imagem;

  img.style.width = "100%";

    // pegar o titulo

  const title = document.createElement("h3");

  title.textContent = produto.nome;

  title.classList.add("card-title");

    // pegar o preco
  const price = document.createElement("p");

  price.textContent = formatPrice(produto.preco);

    // pegar a categoria
  const category = document.createElement("p");

  category.textContent = produto.categoria;


  const btnDetails = document.createElement("button");

  btnDetails.textContent = "Ver detalhes";

  const btnHighlight = document.createElement("button");

  btnHighlight.textContent = "Destacar";

  btnDetails.addEventListener("click", function () {
    showProductDetails(produto);
  });

  btnHighlight.addEventListener("click", function () {
    card.classList.toggle("highlight");
  });


  card.appendChild(img);

  card.appendChild(title);

  card.appendChild(price);

  card.appendChild(category);

  card.appendChild(btnDetails);

  card.appendChild(btnHighlight);


  return card;
}

// Produtos
function renderProducts(produtos) {
  productList.innerHTML = "";

  produtos.forEach(function(produto) {
    const card = createProductCard(produto);
    productList.appendChild(card);
  });
  // percorre os produtos


  const cards = document.querySelectorAll(".card");
  cards.forEach(function(card) {

    console.log(card.getAttribute("data-id"));

    card.style.transition = "0.3s";

  });

}

// Categorias

function renderCategories() {

  categorySelect.innerHTML = "";
  const optionAll = document.createElement("option");
  optionAll.value = "Todas";
  optionAll.textContent = "Todas";

  categorySelect.appendChild(optionAll);

  const categorias = [];

  data.produtos.forEach(function(produto) {
    if (!categorias.includes(produto.categoria)) {
    categorias.push(produto.categoria);
    }

  });


  categorias.forEach(function(categoria) {

    const option = document.createElement("option");
    option.value = categoria;
    option.textContent = categoria;
    categorySelect.appendChild(option);

});

}

// Html dos produto detalhado

function showProductDetails(produto) {

  productDetails.innerHTML = `
  
    <h2>${produto.nome}</h2>
    <img src="${produto.imagem}" width="200">
    <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
    <p><strong>Categoria:</strong> ${produto.categoria}</p>
    <p>
     <strong>Estoque:</strong>
     ${produto.emEstoque ? "Disponível" : "Indisponível"}
    </p>
    <p>${produto.descricao}</p>

  `;
}

// Filtrar

function filterProducts() {

  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categorySelect.value;
  const filtered = data.produtos.filter(function(produto) {

    const matchName = produto.nome.toLowerCase().includes(searchText);

    const matchCategory =
      selectedCategory === "Todas" ||
      produto.categoria === selectedCategory;
    return matchName && matchCategory;
  
});

  return filtered;
}

// filter() - Cria um novo array filtrado.
// includes() - verifica se contem algum texto

searchInput.addEventListener("input", function() {

  const filtered = filterProducts();

  renderProducts(filtered);

});

categorySelect.addEventListener("change", function() {

  const filtered = filterProducts();

  renderProducts(filtered);

});

btnRender.addEventListener("click", function() {

  const filtered = filterProducts();

  renderProducts(filtered);

});

// para aparecer os produtos:

renderCategories();

renderProducts(data.produtos);
