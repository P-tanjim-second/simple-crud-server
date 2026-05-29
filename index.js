const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

const uri = "mongodb://SimpleCrudUser:BhNUjvqBx1S5l82H@ac-rxn15dz-shard-00-00.ytpsesv.mongodb.net:27017,ac-rxn15dz-shard-00-01.ytpsesv.mongodb.net:27017,ac-rxn15dz-shard-00-02.ytpsesv.mongodb.net:27017/?ssl=true&replicaSet=atlas-11qodk-shard-0&authSource=admin&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const run = async () => {
    try{
        await client.connect();

        const database = client.db('SimpleCrud')
        const userCollection = database.collection('users')

        app.get('/users', async (req, res) => {
            const cursor = userCollection.find();
            const result = await cursor.toArray();
            res.send(result)
        })


        await client.db('admin').command({ping: 1});
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally{
        // await client.close();
    }
}

run().catch(console.dir)

app.get('/', (req, res) => {
    res.send("This backend server is running.")
})

app.listen(port, () => {
    console.log("this is from server. Port: ", port)
})