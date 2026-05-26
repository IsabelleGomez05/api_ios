// Importando o express
const express = require('express')
// App(referencia para trabalhar com rotas)
const app = express()

//habilitar o uso do json
app.use(express.json())

//porta de execução do projeto
const port = 3000

//vetor para dados pessoais
const pessoas = [
  { id: 1, nome: 'João', idade: 30 },
  { id: 2, nome: 'Maria', idade: 25 },
  { id: 3, nome: 'Pedro', idade: 35 }
]

// Rota para listar pessoas
app.get('/listar', (req, res) => {
  res.json(pessoas)
})

// Rota para cadastrar pessoas
app.post('/cadastrar', (req, res) => {
    const  nome = req.body.nome
    const idade = req.body.idade
    const id = pessoas.length + 1

    pessoas.push({ id: id, nome: nome, idade: idade })
    res.json({ "nome": nome, "idade": idade, "id": id })
})

// Rota para remover pessoa
app.delete('/remover/:codigo', (req, res) => {
    const codigo = parseInt(req.params.codigo)
    const index = pessoas.findIndex(p => p.id === codigo)
    
    if (index === -1) {
        return res.status(404).json({ message: 'Pessoa não encontrada' })
    }
    
    pessoas.splice(index, 1)
    res.json({ message: 'Pessoa removida com sucesso' })
})

//executar servidor para executar api
app.listen(port, () => {
  console.log(`NODEJS - API REST listening on port ${port}`)
})