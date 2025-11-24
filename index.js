//Dependencias
var express = require('express');
var bodyParser = require('body-parser');
let jwt = require('jsonwebtoken');
let cors = require('cors');


//Modelo
let modelo = require('./modelo.js');


//Inicio de los EndPoints
var app = express();

app.use(cors({origin: '*'}));

app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());



app.get('/', function (req, res){

    modelo.inicio('Emiliano', function(err, filas){

        if(err){
            return res.status(500).json({error: 'Ocurrio un error'});
        }
        else{
            res.json(filas)
        }
    })
})

app.post('/verificar', function(req,res){
    var email = req.body.email;
    var pass = req.body.pass;

    modelo.verificar(email, pass, function(err,filas){
        if (err) {
            return res.status(500).json({error: 'Ocurrio un error'});
        }
        else{
            res.json(filas)
        }
    })
})

app.post('/enviarEmail', function(req,res){
    var email = req.body.email;
    var token = req.body.token;

    modelo.enviarEmail(email, token, function (err,filas){
         if (err) {
            return res.status(500).json({error: 'Ocurrio un error'});
        }
        else{
            res.json(filas);
        }
    })
})

app.get('/confirmar', function(req, res){
    var token = req.query.token;

    jwt.verify(token, 'claveToken2025', function(err, data){
        if(err){
            return res.json({status: "ERROR", mensaje: "Token no valido"});
        }
        else{
            return res.json({status: "OK", mensaje: "Token valido" });
        }
    })
});


//Puerto de conexión de la API
app.listen(3000, () => {
    console.log('Servidor corriendo en el puerto 3000');
})