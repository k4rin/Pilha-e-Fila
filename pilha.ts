// Escreva um programa contendo uma Collection Stack (Pilha) de Objetos string, para organizar a retirada de livros de uma pilha. O programa deverá ter um Menu que aceitará as opções 0, 1, 2 e 3:
// 1: Adicionar um novo livro na pilha. Deve solicitar o nome do livro.
// 2: Listar todos os livros da Pilha
// 3: Retirar um livro da pilha 
// 0: O programa deve ser finalizado. 
// Caso a pilha esteja vazia, ao tentar retirar um livro da pilha, o programa deverá informar que a pilha está vazia.

import { Stack } from "./stack";
import leia = require('readline-sync');

const pilha = new Stack<string>();

let continuar: boolean = true;
let opcao: number;

do{
    console.log("*************************************************");
    console.log("");
    console.log("      1 - Adicionar Livros na Fila");
    console.log("      2 - Listar todos os Livros");
    console.log("      3 - Retirar Livro da Pilha");
    console.log("      0 - Sair");
    console.log("");
    console.log("*************************************************");
    console.log("");
    console.log("Entre com a opção desejada: ");
    opcao = leia.questionInt();

switch(opcao){
    case 1:
        let nome: string = leia.question('Digite o nome de um livro: ');
        pilha.push(nome);
    break;
    case 2:
        console.log("Lista de livros: ");
        pilha.printStack();
    break;
    case 3:
        console.log("Retirando o livro: " + pilha.peek());
        pilha.pop();
    break;
    case 0:
        console.log("Saindo...");
        continuar = false;
    break;
    default:
        console.log("Opcao invalida!!!")


}

} while(continuar)