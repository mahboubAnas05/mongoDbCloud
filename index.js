const express = require('express')
const app = express()

app.listen(82, ()=>{
    console.log('API REST via express')
})

// const MongoClient = require('mongodb').MongoClient
// const url = 'mongodb://localhost:27017'

const client = new MongoClient('mongodb://127.0.0.1:27017')
const dbName = 'dbBoutique'
let db

client.connect().then(()=>{
    db = client.db(dbName)
    console.log("connection avec mongo s'est passée avec succée")
}).catch(err => console.log(err))

// ----------- crud du produits -------------------

// GET : /products
app.get('/products', async (req, res)=>{ // had function kataKhod Lwa9t "async"
   const produits = await db.collection('produit').find({}).toArray() // tsana 7ta yjib data 3Ad kamal "await"
})

// POST : /products
app.post('/products', async (req, res)=>{
    const newProduct = req.body // hadi <=> l'input ta9riban
    const produit = await db.collection('produit').insertOne(newProduct) // insert into produit value (newProduct)
    res.status(201).json(produit)

})

// GET : /products/:id
app.get('/products/:id', async (req, res)=>{
    const id = parseInt(req.params.id)
    const produit = await db.collection('produit').find({id}).toArray()
    res.status(200).json(produit)
})

// PUT : /products/:id
app.put('/products/:id', async (req, res)=>{
    const id = parseInt(req.params.id)
    const produit = await db.collection('produit').replaceOne({id : id}, req.body)
    res.status(200).json(produit)
})

// DELETE : /product/:id
app.delete('/products/:id', async(req, res)=>{
    const id = parseInt(req.params.id)
    const produit = await db.collection('produit').deleteOne({id})
    res.status(200).json(produit)
})