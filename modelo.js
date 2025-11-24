//Dependencias
let mysql = require('mysql');
let jwt = require('jsonwebtoken');
let nodemailer = require('nodemailer');

//Inicio del modelo
let modelo = {};

//Configuracion de BD
let hostDB = 'localhost';
let userDB = 'root';
let passDB = '';
let database = 'autenticacion';

// Función de prueba/inicio
modelo.inicio = function(nombre, callback){
    callback(null, {nombre: nombre, status: 'Conectando'});
}

// Función principal para verificar credenciales de usuario
modelo.verificar = function(email, pass, callback){

    var conexion = mysql.createConnection({
        host: hostDB,
        user: userDB,
        password: passDB,
        database: database
    });

    conexion.connect((err) => {

        if (err) {
            console.log("Error de conexión:", err);
            return callback(err, null);
        }

        var consulta = 'SELECT * FROM users WHERE email = ? AND password = ?';

        conexion.query(consulta, [email, pass], function(error_query, filas) {

            if (error_query) {
                console.log("Error en consulta:", error_query);
                return callback(error_query, null);
            }

            if (filas.length >= 1) {
                var token = jwt.sign({ email: email }, 'claveToken2025');
                callback(null, {
                    status: "OK",
                    datos: filas[0],
                    mensaje: "Usuario encontrado",
                    token: token
                });
            } else {
                callback(null, {
                    status: "OK",
                    datos: null,
                    mensaje: "Usuario NO encontrado"
                });
            }

            conexion.end();
        });
    });
}

modelo.enviarEmail = function(email, token, callback)
{
    // Configuración del transportador SMTP
    let transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
            user: 'emicis123@gmail.com',
            pass: 'exaz xaws pajt ymxc'
        }
    });

    //setup de los datos que va a recibir
    let mailOptions = {
        from: 'emicis123@gmail.com',
        to: email,
        subject: 'Confirmación de cuenta',
        text: "Haz click en la siguiente liga para confirmar tu cuenta: http://localhost:3000/confirmar?token=" + token
    };

    transporter.sendMail(mailOptions, (error, info)=>{
        if (error){
            console.log("Correo NO enviado: ");
            callback(null, {status: "ERROR", mensaje: "Correo NO enviado"});
        }
        else {
            console.log("Correo enviado: ");
            callback(null, {status: "OK", mensaje: "Correo enviado"});
        }
    });
}


module.exports = modelo;
