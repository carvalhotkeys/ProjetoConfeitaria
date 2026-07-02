//==============================================
// CARRINHO - ANDREIA PESSOA CONFEITARIA
//==============================================

// Busca os produtos salvos
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// Elementos da página
const listaCarrinho = document.getElementById("listaCarrinho");
const totalItens = document.getElementById("totalItens");
const subtotal = document.getElementById("subtotal");
const totalPedido = document.getElementById("totalPedido");

// Badge da Navbar
const badgeCarrinho = document.getElementById("badgeCarrinho");

const FRETE = 15;

//==============================================
// ATUALIZA BADGE DA NAVBAR
//==============================================

function atualizarBadge() {

    if (!badgeCarrinho) return;

    let quantidade = 0;

    carrinho.forEach(produto => {
        quantidade += produto.quantidade;
    });

    badgeCarrinho.textContent = quantidade;

    if (quantidade <= 0) {
        badgeCarrinho.style.display = "none";
    } else {
        badgeCarrinho.style.display = "inline-block";
    }

}

//==============================================
// RENDERIZA O CARRINHO
//==============================================

function renderizarCarrinho() {

    listaCarrinho.innerHTML = "";

    if (carrinho.length === 0) {

        listaCarrinho.innerHTML = `

            <div class="text-center py-5">

                <i class="bi bi-cart-x"
                   style="font-size:70px;color:#e86d95;"></i>

                <h3 class="mt-3">

                    Seu carrinho está vazio

                </h3>

                <p>

                    Adicione alguns produtos deliciosos.

                </p>

                <a href="produtos.html"
                   class="btn btn-primary">

                    Ver Produtos

                </a>

            </div>

        `;

        totalItens.innerHTML = "0 item(s)";
        subtotal.innerHTML = "R$ 0,00";
        totalPedido.innerHTML = "R$ 0,00";

        atualizarBadge();

        return;

    }

    let soma = 0;
    let quantidadeTotal = 0;

    carrinho.forEach((produto, index) => {

        soma += produto.preco * produto.quantidade;
        quantidadeTotal += produto.quantidade;

        listaCarrinho.innerHTML += `

        <div class="cart-item">

            <img
                src="${produto.imagem}"
                class="cart-image"
                alt="${produto.nome}">

            <div class="cart-info">

                <h4>${produto.nome}</h4>

                <p>${produto.preco.toLocaleString('pt-BR',{
                    style:'currency',
                    currency:'BRL'
                })}</p>

                <div class="quantity">

                    <button onclick="diminuir(${index})">
                        -
                    </button>

                    <span>
                        ${produto.quantidade}
                    </span>

                    <button onclick="aumentar(${index})">
                        +
                    </button>

                </div>

            </div>

            <h5>

                ${(produto.preco * produto.quantidade)
                    .toLocaleString('pt-BR',{
                        style:'currency',
                        currency:'BRL'
                    })}

            </h5>

            <i
                class="bi bi-trash remove-item"
                onclick="remover(${index})">
            </i>

        </div>

        `;

    });

    totalItens.innerHTML = quantidadeTotal + " item(s)";

    subtotal.innerHTML = soma.toLocaleString('pt-BR',{
        style:'currency',
        currency:'BRL'
    });

    totalPedido.innerHTML = (soma + FRETE).toLocaleString('pt-BR',{
        style:'currency',
        currency:'BRL'
    });

    atualizarBadge();

}

//==============================================
// AUMENTAR
//==============================================

//==============================================
// AUMENTAR
//==============================================

function aumentar(index){

    carrinho[index].quantidade++;
    
    salvar();
    

}

//==============================================
// DIMINUIR
//==============================================

function diminuir(index){

    if(carrinho[index].quantidade > 1){

        carrinho[index].quantidade--;

    }else{

        carrinho.splice(index,1);

    }

    salvar();

}

//==============================================
// REMOVER
//==============================================

function remover(index){

    carrinho.splice(index,1);

    salvar();

}

//==============================================
// SALVAR
//==============================================

function salvar(){

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    atualizarBadge();

    renderizarCarrinho();

}

//==============================================
// INICIAR
//==============================================

document.addEventListener("DOMContentLoaded", () => {

    renderizarCarrinho();

    atualizarBadge();

});