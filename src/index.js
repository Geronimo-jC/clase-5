const express = require("express");
const app = express();

const data = [
    {
        nombre: "Beatriz",
        edad: 22
    },
    {
        nombre: "Angeles",
        edad: 27
    },
    {
        nombre: "Facundo",
        edad: 24
    },
    {
        nombre: "Facundo",
        edad: 30
    }
]

app.get("/data/:id", (req, res) => {
    let indice = req.params.id

    res.send(data[indice]);
});

app.get("/data/filter/:name",(req,res)=>{
    let name = req.params.name
    let response = data.find(objeto=> name == objeto.nombre)
    
    if(!response){
        res.send("No encontrado")
    }

    res.send(response)
})

app.get("/data",(req,res)=>{
    res.send(data)
})

app.listen(3000, () => {
    console.log("Servidor escuchando en el puerto 3000");
});