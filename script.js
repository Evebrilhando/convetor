async function converter() {

    const valor = document.getElementById("valor").value;
    const origem = document.getElementById("origem").value;
    const destino = document.getElementById("destino").value;

    if (valor === "") {
        alert("Digite um valor!");
        return;
    }

    const url = `https://api.exchangerate-api.com/v4/latest/${origem}`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();

        const taxa = dados.rates[destino];
        const resultado = valor * taxa;

        document.getElementById("resultado").innerText =
            `Resultado: ${resultado.toFixed(2)} ${destino}`;

    } catch (erro) {
        document.getElementById("resultado").innerText =
            "Erro ao buscar cotação.";
    }
}