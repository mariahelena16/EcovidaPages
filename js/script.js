
document.addEventListener('DOMContentLoaded', function () {

    // Pega o container do item
    const addItem = document.getElementById('additem');

    
    if (!addItem) return;

    // Pega os elementos
    const btnMais = addItem.querySelector('.btnmais');
    const btnMenos = addItem.querySelector('.btnmenos');
    const numero = addItem.querySelector('.nmr');

    // Começa com a quantidade que está no HTML
    let quantidade = parseInt(numero.textContent);

    // Quando clicar no botão +
    btnMais.addEventListener('click', function () {
        quantidade++; // soma 1
        numero.textContent = quantidade; // atualiza na tela
    });

    // Quando clicar no botão -
    btnMenos.addEventListener('click', function () {

    
        if (quantidade > 1) {
            quantidade--;
            numero.textContent = quantidade;

        } else {
    
            quantidade = 0;
            numero.textContent = 0;

            alert("Item removido do carrinho");
        }
    });

});