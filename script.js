
// Lista de marmitas
const marmitas = [
    {
        nome: "Marmita Fit",
        preco: 19.90
    },
    {
        nome: "Carne de Panela",
        preco: 22.90
    },
    {
        nome: "Marmita Vegetariana",
        preco: 18.90
    },
    {
        nome: "Frango Cremoso",
        preco: 21.90
    },
    {
        nome: "Strogonoff de Frango",
        preco: 23.90
    },
    {
        nome: "Peixe Grelhado",
        preco: 25.90
    },
    {
        nome: "Carne Moída",
        preco: 19.90
    },
    {
        nome: "Almôndegas",
        preco: 22.90
    },
    {
        nome: "Legumes Salteados",
        preco: 20.90
    },
    {
        nome: "Marmita Especial",
        preco: 27.90
    }
];

function calcularTotal(preco, idQuantidade, idTotal) {

    let quantidade = Number(
        document.getElementById(idQuantidade).value
    );

    if (quantidade < 1 || quantidade > 20) {
        alert("Escolha uma quantidade entre 1 e 20.");
        return;
    }

    let total = preco * quantidade;

    document.getElementById(idTotal).innerHTML =
        "R$ " + total.toFixed(2).replace(".", ",");
}

function finalizarPedido(nome, preco, idQuantidade) {

    let quantidade = Number(
        document.getElementById(idQuantidade).value
    );

    if (quantidade < 1 || quantidade > 20) {
        alert("Informe uma quantidade válida.");
    } else {

        let total = preco * quantidade;

        alert(
            "Pedido realizado!\n\n" +
            "Marmita: " + nome + "\n" +
            "Quantidade: " + quantidade + "\n" +
            "Valor unitário: R$ " + preco.toFixed(2) + "\n" +
            "Valor total: R$ " + total.toFixed(2)
        );
    }
}