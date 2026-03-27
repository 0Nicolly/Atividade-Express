const express = require('express')
const app = express() 
const port = 3000 

app.use((req, res, next) => {
  console.log('Acessou:', req.url)
  next()
})

//Definindo rotas

app.get('/', (req, res) => {
    res.send('Página inicial') 
})

app.get('/about', (req, res) => {
    res.send('Página About') 
})

app.post('/data', (req, res) => {
    res.send('Página Date')
})

app.get('/users', (req, res) => {
    res.redirect('/signup') 
})

app.get('/signin', (req, res) => {
    res.send('Página Sign in - exibe formulário')
})

app.get('/signup', (req, res) => {
    res.send('Página Sign up')
})

app.get('/users/:userid', (req, res) => { 
    const id = req.params.userid 

    res.send(`Seja bem vindo(a), Usuário ${id}!!`)
})

app.get('/*splat', (req, res) => {
    res.status(404).send('Error 404 - Página não encontrada :( <a href="/">Voltar ao início</a>')
})

//Iniciando o servidor
app.listen(port, () => {
    console.log(`Escutando porta ${port}`)
})

