document.getElementById("salaryForm").addEventListener("submit", function (event) {
    
        event.preventDefault();

        let hourlyRate = document.getElementById("hourlyRate");
        let workedHours = document.getElementById("workedHours");
        let numberOfChildren = document.getElementById("numberOfChildren");
        let familyAllowance;
        let grossSalary = hourlyRate.value * workedHours.value;

        if (grossSalary <= 788) {
            familyAllowance = numberOfChildren.value * 30.50
        }
        else if (grossSalary > 788 && grossSalary <= 1100) {
            familyAllowance = numberOfChildren.value * 18.50

        } else {
            familyAllowance = numberOfChildren.value * 11.90

        }

        let netSalary = grossSalary + familyAllowance;

        document.getElementById('respGrossSalary').textContent = " O Salario bruto é R$ " + grossSalary.toFixed(2);
        document.getElementById('respFamilyAllowance').textContent = "O Salario familia é R$ " + familyAllowance.toFixed(2);
        document.getElementById('respNetSalary').textContent = " Salario Liquido a receber R$ " + netSalary.toFixed(2);

    });
