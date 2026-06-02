const { MongoClient } = require('mongodb')

const MongoClient = require('mongodb').MongoClient
const url = 'mongodb://localhost:27017'
const dbName = 'dbBoutique'

let db 

MongoClient.connect(url, (err, client)=>{
    console.log("connection avec mongo s'est passée avec succée")
    db = client.db(dbName)
})

// ----------- crud du
