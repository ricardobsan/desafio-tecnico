function addFibonacci() {

    const fiboNumber = Number(document.getElementById("fiboNumber").value);

    // 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610 
    // // 1, 1, 2, 4, 7, 11, 18, 36, 65, 101, 166, 332, 599, 931, 1530

    if (!Number.isInteger(fiboNumber) || fiboNumber <= 0) {
        alert("Digite um número inteiro maior que 0.");
        return;
    }

    let sequence = [];

    sequence.push(1);

    if (fiboNumber > 1)
        sequence.push(1);

    if (fiboNumber > 2)
        sequence.push(2);

    while (sequence.length < fiboNumber) {

        let ultimo = sequence[sequence.length - 1];
        let proximo;

        if (ultimo % 2 === 0) {

            proximo =
                sequence[sequence.length - 1] +
                sequence[sequence.length - 2] +
                sequence[sequence.length - 3];

        } else {
            proximo =
                sequence[sequence.length - 1] +
                sequence[sequence.length - 2];

        }

        sequence.push(proximo);

    }
    const fiboTrue = sequence.includes(fiboNumber);

    if (fiboTrue) {
        document.getElementById('fiboTrue').textContent = ` O Número ${fiboNumber} faz parte da sequencia de fibonacci;`
    }

    else {
        document.getElementById('fiboTrue').textContent = `O Número ${fiboNumber} Não faz parte da sequencia de fibonacci; `
    }


    document.getElementById("respFibo").textContent =
        sequence.join(" - ");
}