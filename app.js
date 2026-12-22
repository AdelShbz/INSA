const express = require('express');
const bodyParser = require('body-parser')
const { MongoClient, ObjectId } = require('mongodb');
const dotenv = require('dotenv');
dotenv.config({ quiet: true });
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const uri = process.env.URI;
let client;
let database;

async function connectToDatabase() {
    try{
        client = new MongoClient(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverApi: {
                version: '1',
                strict: true,
                deprecationErrors: true
            }
        });
        await client.connect();
        database = client.db()
    }catch(err){
        res.send(err);
    }
}

connectToDatabase();

app.get('/', (req, res) => {
    res.send('it worked...')
})

app.post('/note', async (req, res) => {
    try{
        const note = {text} = req.body;
        const collection = database.collection('note');
        await collection.insertOne(note);
        res.send(note)
    }catch(err) {
        res.send(err)
    }
})
app.put('/summ', async (req, res) => {
    try{
        const { _id } = req.body;
        const objId = new ObjectId(_id);
        const collection = database.collection('note');
        // const data = await collection.find({'_id': objId}).toArray();
        // data[0].text // --> Send text to a free text model and save it in the summ field
        const summ = 'the summary of the text should be saved here.';
        const keywords = 'Keywords should be stored here.'
        const result = await collection.updateOne(
            { _id: objId },
            { $set: { summ: summ, keywords: keywords } }
        );
        res.send(result)
    }catch(err) {
        res.send(err)
    }
})
const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});