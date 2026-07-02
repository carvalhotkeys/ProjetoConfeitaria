//==============================================
// BADGE DO CARRINHO
//==============================================

function atualizarBadgeCarrinho() {

    const badge = document.getElementById("badgeCarrinho");

    if (!badge) return;

    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    let quantidade = 0;

    carrinho.forEach(produto => {
        quantidade += produto.quantidade;
    });

    badge.textContent = quantidade;

    badge.style.display = quantidade > 0 ? "inline-block" : "none";

}

document.addEventListener("DOMContentLoaded", atualizarBadgeCarrinho);