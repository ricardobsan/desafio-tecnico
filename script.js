const salary = document.getElementById("salary");
const sequence = document.getElementById("sequence");
const fibonacci = document.getElementById("fibonacci");


function mostrarSecao(secao) {
    salary.hidden = true;
    sequence.hidden = true;
    fibonacci.hidden = true;

    secao.hidden = false;
}

document.getElementById("btnSalary").addEventListener("click", () => {
    mostrarSecao(salary);
});

document.getElementById("btnSequence").addEventListener("click", () => {
    mostrarSecao(sequence);
});

document.getElementById("btnFibonacci").addEventListener("click", () => {
    mostrarSecao(fibonacci);
});


document.getElementById('year').textContent = new Date().getFullYear();