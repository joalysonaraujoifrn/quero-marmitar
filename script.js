
const lista = [];

class Marmita {
    constructor(id, img, nom, desc, ing, preco) {
        this.id = id;
        this.imagem = img;
        this.nome = nom;
        this.descricao = desc;
        this.ingredientes = ing;
        this.preco = preco;
    }

    comoCard() {
        const card = document.createElement("article");
        card.setAttribute("class", "marmita-card");
        card.innerHTML = `
            <img src="${this.imagem}" alt="${this.nome}"/>
            <div class="marmita-card-body">
                <h3>${this.nome}</h3>
                <p>${this.descricao}</p>
                <p>Preço: R$ ${this.preco.toFixed(2)}</p>
                <a class="btn" href="detalhes.html?id=${this.id}">
                    Encomendar
                </a>
            </div>
        `;
        return card;
    }

    comoDetalhe() {
        return `
            <div class="detail-photo">
                <img src="${this.imagem}" alt="${this.nome}"/>
            </div>
            <div class="detail-info">
                <h1>${this.nome}</h1>
                <p>${this.descricao}</p>
                <h3>Ingredientes:</h3>
                <p>${this.ingredientes}</p>
                <h3>Preço: R$ ${this.preco.toFixed(2)}</h3>
                <label>Quantidade:</label>
                <input
                    type="number"
                    id="quantidade"
                    value="1"
                    min="1"
                    max="20"
                    oninput="calcularTotal(${this.preco})"
                />
                <h3>Valor total:</h3>
                <strong id="total">
                    R$ ${this.preco.toFixed(2)}
                </strong>
                <br><br>
                <button class="btn"
                    onclick="finalizarPedido(${this.id})">
                    Confirmar pedido
                </button>
            </div>
        `;
    }
}

window.addEventListener("load", function(e) {
    const m1 = new Marmita(
        1,
        "./imagens/marmita-fit.jpg",
        "Marmita Fit",
        "Uma refeição saudável e deliciosa.",
        "Frango grelhado, arroz integral e legumes.",
        19.90
    );
    const m2 = new Marmita(
        2,
        "./imagens/carne-panela.jpg",
        "Carne de Panela",
        "Carne macia e saborosa.",
        "Carne bovina, arroz, feijão e batata.",
        22.90
    );
    const m3 = new Marmita(
        3,
        "./imagens/marmita-vegetariana.jpg",
        "Marmita Vegetariana",
        "Uma refeição leve e nutritiva.",
        "Arroz, feijão, abobrinha, cenoura e brócolis.",
        18.90
    );
    const m4 = new Marmita(
        4,
        "./imagens/frango-cremoso.jpg",
        "Frango Cremoso",
        "Frango preparado com molho cremoso.",
        "Frango, creme de leite, arroz e batata palha.",
        21.90
    );
    const m5 = new Marmita(
        5,
        "./imagens/strogonoff.jpg",
        "Strogonoff de Frango",
        "Uma combinação clássica e deliciosa.",
        "Frango, molho de tomate, creme de leite e batata palha.",
        23.90
    );
    const m6 = new Marmita(
        6,
        "./imagens/peixe.jpg",
        "Peixe Grelhado",
        "Uma refeição leve e saborosa.",
        "Peixe grelhado, arroz, purê de batata e salada.",
        25.90
    );
    const m7 = new Marmita(
        7,
        "./imagens/carne-moida.jpg",
        "Carne Moída",
        "Uma refeição caseira.",
        "Carne moída, arroz, feijão e legumes.",
        19.90
    );
    const m8 = new Marmita(
        8,
        "./imagens/almondegas.jpg",
        "Almôndegas",
        "Almôndegas suculentas e saborosas.",
        "Almôndegas bovinas, arroz, feijão e molho de tomate.",
        22.90
    );
    const m9 = new Marmita(
        9,
        "./imagens/legumes.jpg",
        "Legumes Salteados",
        "Uma opção leve e colorida.",
        "Brócolis, cenoura, abobrinha e grão-de-bico.",
        20.90
    );
    const m10 = new Marmita(
        10,
        "./imagens/marmita-especial.jpg",
        "Marmita Especial",
        "Uma refeição completa.",
        "Carne bovina, frango, arroz, feijão e salada.",
        27.90
    );
    lista.push(m1, m2, m3, m4, m5,
               m6, m7, m8, m9, m10);
    if (document.getElementById("marmita-list") != null) {
        exibirLista();
    }
    if (document.getElementById("marmita-detalhe") != null) {
        exibirDetalhe();
    }
});

function exibirLista() {
    const marmita_list = document.getElementById("marmita-list");
    marmita_list.innerHTML = "";
    for (let i = 0; i < lista.length; i++) {
        let item = lista[i];
        marmita_list.append(item.comoCard());
    }
}

function exibirDetalhe() {
    const parametros = new URLSearchParams(window.location.search);
    const id = Number(parametros.get("id"));
    const marmita_detalhe = document.getElementById("marmita-detalhe");
    marmita_detalhe.innerHTML = "";
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].id == id) {
            marmita_detalhe.innerHTML = lista[i].comoDetalhe();
        }
    }
}

function calcularTotal(preco) {
    const quantidade = Number(
        document.getElementById("quantidade").value
    );
    if (quantidade >= 1 && quantidade <= 20) {
        const total = preco * quantidade;
        document.getElementById("total").innerHTML =
            "R$ " + total.toFixed(2).replace(".", ",");
    } else {
        document.getElementById("total").innerHTML =
            "Quantidade inválida";
    }
}

function finalizarPedido(id) {
    const quantidade = Number(
        document.getElementById("quantidade").value
    );
    if (quantidade >= 1 && quantidade <= 20) {
        for (let i = 0; i < lista.length; i++) {
            if (lista[i].id == id) {
                const total = lista[i].preco * quantidade;
                alert(
                    "Pedido confirmado!\n\n" +
                    "Marmita: " + lista[i].nome + "\n" +
                    "Quantidade: " + quantidade + "\n" +
                    "Valor total: R$ " +
                    total.toFixed(2).replace(".", ",")
                );
            }
        }
    } else {
        alert("Escolha uma quantidade entre 1 e 20.");
    }
}