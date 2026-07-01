function addFibonacci(){
    const fiboNumber = Number(document.getElementById("fiboNumber").value);
    let a = 1 , b =1;
    let sequence = []
    

    for(let i = 1; i <= fiboNumber; i++){
        sequence.push(a)
        let temp = a + b; 
        a = b;
        b= temp;
    }

    const fiboTrue = sequence.includes(fiboNumber);
    console.log(fiboTrue)

    if(fiboTrue){
        document.getElementById('fiboTrue').textContent = `O Número ${fiboNumber} faz parte da sequencia de fibonacci`;
    }
    else{
        document.getElementById('fiboTrue').textContent = `O Número ${fiboNumber} Não faz parte da sequencia de fibonacci`;

    }
    
    document.getElementById('respFibo').textContent = sequence.join (" - ");

    console.log("deu certo")

}
