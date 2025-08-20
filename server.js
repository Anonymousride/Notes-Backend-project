// SCHEMA -> Jo data hum DB ke ander store krna wale h vo kaisa dekhega usse hi hum SCHEMA kehta h

const express = require('express');
const connectToDB = require('./src/db/db');
const noteModel = require('./src/models/note.model')

const app = express();
app.use(express.json())


app.get('/', (req, res) => {
    res.send("Hello Sheryiansss...");
})

app.post('/notes', async (req, res) => {
    const { title, description } = req.body;

    await noteModel.create({
        title, description
    })

    res.json({
        message: "Notes created successfully",
    })
})

app.get('/notes', async (req, res) => {

    const notes = await noteModel.find()

    res.json({
        message: "Notes fetch successfully",
        notes
    })
})

app.delete('/notes/:index', async (req, res) => {
    const noteId = req.params.index;

    await noteModel.findOneAndDelete({
        _id : noteId
    })

    res.json({
        message: "Note deleted successfully",
        result: noteId
    })
})

app.patch('/notes/:index', async (req, res) => {
    const noteId = req.params.index;
    const { title } = req.body;

    await noteModel.findOneAndUpdate({
        _id: noteId
    }, {
        title: title
    })

     res.json({
        message: "Note updated successfully",
     })
})


connectToDB();
app.listen(3000, () => {
    console.log("Server is running on port 3000");
})