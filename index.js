function somar(){
     // pegando os valores do HTML e convertendo para number no js
     const n1 = Number(document.getElementById("num1").value);
     const n2 = Number(document.getElementById("num2").value);
 
     // somando os valores
     const soma = n1+n2;
 
     // colocando o resultado no HTML
     document.getElementById("Resultado").textContent = "A soma é: " + soma;
 }
 
 function subtração(){
    // pegando os valores do HTML e convertendo para number no js
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);
 
    // somando os valores
    const subtração = n1-n2;
 
    // colocando o resultado no HTML
    document.getElementById("Resultado").textContent = "O resultado da subtração é: " + subtração;
 }  
 
 function multiplicar(){
     // pegando os valores do HTML e convertendo para number no js
     const n1 = Number(document.getElementById("num1").value);
     const n2 = Number(document.getElementById("num2").value);
  
     // somando os valores
     const multiplicação = n1*n2;
  
     // colocando o resultado no HTML
     document.getElementById("Resultado").textContent = "O resultado da multiplicação é: " + multiplicação;
  }  
 
  function divisão(){
     // pegando os valores do HTML e convertendo para number no js
     const n1 = Number(document.getElementById("num1").value);
     const n2 = Number(document.getElementById("num2").value);
  
     // somando os valores
     const divisão = n1/n2;
  
     // colocando o resultado no HTML
     document.getElementById("Resultado").textContent = "O resultado da multiplicação é: " + divisão;
  }
     