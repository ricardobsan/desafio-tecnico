

function addSequence() {
    let totalNumbers = []
    let quantSequence;

    while (true ) {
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

            if (Number.isInteger(numbersArray) && numbersArray > 0 ) {
                break;
            }
            alert("Digite numeros inteiros, maior que 0.");
        }
        totalNumbers.push(numbersArray);
    }


    let numberLarge = Math.max.apply(null, totalNumbers)
    let numberSmall = Math.min.apply(null, totalNumbers)

    document.getElementById('numberList').textContent = " Você digitou os numeros: " + totalNumbers.join(" - ");
    document.getElementById('smallestNumber').textContent = "Menor numero: " + numberSmall;
    document.getElementById('largestNumber').textContent = "Maior numero: " + numberLarge;

}