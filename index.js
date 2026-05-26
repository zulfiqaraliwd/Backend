const express = require('express')
const app = express()
const port = 4001;

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/zul', (req, res) => {
  res.send('Zulfiqar Ali')
})

app.get('/fullname', (req , res) => {
    res.send('<h1>Your full name is zulfiqar ali</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})