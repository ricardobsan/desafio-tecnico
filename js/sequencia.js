

function addSequence() {
    let totalNumbers = []
    let quantSequence;
    let maior;
    let segMaior;
    let menor;

    while (true) {
        quantSequence = Number(prompt("Digite a quantidade de numeros da sequencia "))

        if (Number.isInteger(quantSequence) && quantSequence > 0) {
            break;
        }
        alert("Digite um número inteiro, maior que 0.");
        continue;
    }

    for (let i = 1; i <= quantSequence; i++) {
        let numbersArray;

        while (true) {
            numbersArray = Number(prompt(` Digite o ${i}º numero \n Total ${i}/${quantSequence}`))

            if (Number.isInteger(numbersArray) && numbersArray > 0) {
                break;
            }
            alert("Digite numeros inteiros, maior que 0.");
        }
        totalNumbers.push(numbersArray);

        if (i === 1) {
            menor = numbersArray
            maior = numbersArray;
            segMaior = null
        }
        if (numbersArray > maior) {
            segMaior = maior;
            maior = numbersArray;
        }

        else if (
            numbersArray < maior &&
            (segMaior === null || numbersArray > segMaior)
        ) {
            segMaior = numbersArray;
        }

        if (numbersArray < menor) {
            menor = numbersArray
        }
    }

    document.getElementById('segMaior').textContent = "Segundo Maior: " + segMaior;
    document.getElementById('numberList').textContent = " Você digitou os numeros: " + totalNumbers.join(" - ");
    document.getElementById('smallestNumber').textContent = "Menor numero: " + menor;
    document.getElementById('largestNumber').textContent = "Maior numero: " + maior;

}