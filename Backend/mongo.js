require("dotenv").config();
const mongoose = require("mongoose");

// 1. Configuración de la conexión a MongoDB(Local en Compass)
// En desarrollo local (Mongo Compass) usa 127.0.0.1:27017
// En producción (Mongo Atlas / Render) toma la variable MONGODB_URI o MONGO_URI del .env

const uriNube = process.env.MONGODB_URI || process.env.MONGO_URI;
const MONGO_URI = uriNube || "mongodb://127.0.0.1:27017/tienda_nosql";

mongoose
    .connect(MONGO_URI)
    .then(() => {
        const modo = uriNube ? "MongoDB Atlas" : "MongoDB Local";
        console.log(`Conexión exitosa con la BD de NoSQL: ${modo}`);
    })
    .catch((error) => {
        console.error("Error al conectar con la BD de NoSQL", error.message);
    });


const resenaSchema = new mongoose.Schema({
    producto:{
        type: String,
        required: true,
        trim: true
    },
    cliente:{
        type: String,
        required: true,
        trim: true
    },
    calificacion:{
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    comentario:{
        type: String,
        required: true,
        trim: true,
    },
    etiquetas:{
        type: [String],
        default: [],

    },
    detalles:{
        pros: { type: String, default: "", trim: true },
        contras: { type: String, default: "", trim: true },
    },
    fecha:{
        type: Date,
        default: Date.now,
    }
})  


const Resena = mongoose.model("Resena", resenaSchema, "resena");

module.exports = Resena;