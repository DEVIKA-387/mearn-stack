const express = require('express')
const app = express()
const port = 3000
app.use(express.static('public'))
 app.get('/', (req, res) => {
   res.send('Hello Worlds!')
 })

 app.get('/login', (req, res) => {
    res.send('login page!')
  })

  app.get('/contacts', (req, res) => {
    res.send('contacts..')
  })

  app.post('/', (req, res) => {
    res.send('Got a POST request')
  })

  app.put('/user', (req, res) => {
    res.send('Got a PUT request at /user')
  })

  const path=require('path')
  app.get('/aboutus',(req,res)=>{
    res.sendFile(path.join(__dirname,'first.html'))
  })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
