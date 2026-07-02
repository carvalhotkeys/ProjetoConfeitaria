//==================================================
// ANDREIA PESSOA CONFEITARIA
// PRODUTOS
//==================================================

const produtos = [

    {
        id:1,
        nome:"Bolo de Chocolate",
        preco:89.90,
        imagem:"imgs/bolochocolate.jpg"
    },

    {
        id:2,
        nome:"Bom bom aberto",
        preco:26.90,
        imagem:"imgs/bombom.jpg"
    },

    {
        id:3,
        nome:"Brownie Gourmet",
        preco:18.90,
        imagem:"imgs/brownie.jpg"
    },

    {
        id:4,
        nome:"Cookie Artesanal",
        preco:12.90,
        imagem:"imgs/cookie.jpg"
    },

    {
        id:5,
        nome:"Pudim",
        preco:79.90,
        imagem:"imgs/pudim.jpg"
    },

    {
        id:6,
        nome:"Brownie com recheio",
        preco:26.90,
        imagem:"imgs/browniek.jpg"
    },

    {
        id:7,
        nome:"Bolo de Morango",
        preco:22.90,
        imagem:"imgs/bolo.jpg"
    },

    {
        id:8,
        nome:"Pote da Felicidade",
        preco:19.90,
        imagem:"imgs/potef.jpg"
    },

    {
        id:9,
        nome:"Chocolate Nobre",
        preco:15.90,
        imagem:"imgs/crock.jpg"
    }

];

const listaProdutos = document.getElementById("listaProdutos");

//==================================================
// RENDERIZA OS PRODUTOS
//==================================================

function carregarProdutos(){

    listaProdutos.innerHTML = "";

    produtos.forEach((produto)=>{

        listaProdutos.innerHTML += `

        <div class="col-lg-4 col-md-6">

            <div class="product-card">

                <img
                    src="${produto.imagem}"
                    alt="${produto.nome}"
                    class="product-image">

                <div class="product-info">

                    <h4>

                        ${produto.nome}

                    </h4>

                    <p class="price">

                        ${produto.preco.toLocaleString('pt-BR',{

                            style:'currency',

                            currency:'BRL'

                        })}

                    </p>

                    <button
                        class="btn btn-primary w-100"
                        onclick="adicionarCarrinho(${produto.id})">

                        <i class="bi bi-cart-fill me-2"></i>

                        Adicionar ao Carrinho

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}
//==================================================
// ADICIONAR PRODUTO AO CARRINHO
//==================================================

//==============================================
// TOAST
//==============================================

function mostrarToast(texto){

    const toast = document.createElement("div");

    toast.className = "toast-sucesso";

    toast.innerHTML = `

        <div class="toast-icon">

            <i class="bi bi-check-circle-fill"></i>

        </div>

        <div class="toast-conteudo">

            <h6>Produto adicionado!</h6>

            <p>${texto}</p>

        </div>

        <a href="carrinho.html" class="toast-btn">

            <i class="bi bi-bag-heart-fill"></i>

            Ver Carrinho

        </a>

    `;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("mostrar");

    },100);

    setTimeout(()=>{

        toast.classList.remove("mostrar");

        setTimeout(()=>{

            toast.remove();

        },400);

    },4000);

}

function adicionarCarrinho(id){

    // Procura o produto pelo ID
    const produto = produtos.find(p => p.id === id);

    // Busca o carrinho salvo
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Verifica se o produto já existe
    const existente = carrinho.find(item => item.id === id);

    if(existente){

        existente.quantidade++;

    }else{

        carrinho.push({

            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: 1

        });

    }

    // Salva novamente
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    // Atualiza o badge da navbar imediatamente
    if (typeof atualizarBadgeCarrinho === "function") {
    atualizarBadgeCarrinho();
    }

    // Mensagem
    mostrarToast(produto.nome + " foi adicionado ao carrinho.");

}



carregarProdutos();
