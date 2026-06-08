const alunos = 12 


function prs() {
    let alunosc = prompt("Digite a contidade de alunos")
    if(alunos > alunosc){
        alert("Nem todos os alunos responderam a chamada")
    
    }else if (alunos == alunosc){
        alert("Todos os alunos responderam a chamada")
    }

}