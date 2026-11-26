import {response,request} from 'express';
import {Conexion} from '../database/Conexion.js';

const conx = new Conexion();

const controlador = {
    usuariosGet :  (req, res = response) => {
        conx.getlistado()    
            .then( msg => {
                console.log('🔵 Listado correcto!');
                res.status(200).json(msg);
            })
            .catch( err => {
                console.error('❌ Error:', err);
                // Error de conexión
                if (err && err.code === 'ER_ACCESS_DENIED_ERROR') {
                    return res.status(500).json({
                        error: 'Error de conexión a la Base de Datos (credenciales incorrectas)'
                    });
                }
                if (err && err.code === 'ECONNREFUSED') {
                    return res.status(500).json({
                        error: 'No se puede conectar al servidor MySQL'
                    });
                }
                // Sin resultados
                if (err === 'NO_ROWS') {
                    return res.status(404).json({
                        msg: 'No se han encontrado registros'
                    });
                }
                // Cualquier otro error
                res.status(500).json({
                    error: 'Error interno del servidor'
                });
        });
    },
    usuarioGet :  (req, res = response) => {
        conx.getUsuario(req.params.dni)    
            .then( msg => {
                console.log('🔵 Usuario obtenido correctamente!');
                res.status(200).json(msg);
            })
            .catch( err => {
                console.error('❌ Error:', err);
               // Error de conexión
                if (err && err.code === 'ER_ACCESS_DENIED_ERROR') {
                    return res.status(500).json({
                        error: 'Error de conexión a la Base de Datos (credenciales incorrectas)'
                    });
                }
                if (err && err.code === 'ECONNREFUSED') {
                    return res.status(500).json({
                        error: 'No se puede conectar al servidor MySQL'
                    });
                }
                // Sin resultados
                if (err === 'NO_ROWS') {
                    return res.status(404).json({
                        msg: 'No se han encontrado registros'
                    });
                }
                // Cualquier otro error
                res.status(500).json({
                    error: 'Error interno del servidor'
                });
            });
    },
    usuariosPost :  (req = request, res = response) => {
        conx.registrarUsuario(req.body.dni, req.body.nombre, req.body.clave, req.body.tfno)    
            .then( msg => {
                console.log('🔵 Insertado correctamente!');
                res.status(201).json(msg);
            })
            .catch( err => {
                console.error('‼️ Fallo en el registro!', err);
                if (err && err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        error: 'El usuario ya existe'
                    });
                }
                res.status(500).json({
                    error: 'Error interno del servidor'
                });
            });
    },
    usuariosDelete :  (req, res = response) => {
        conx.borrarUsuario(req.params.dni)    
            .then( msg => {
                if (msg.affectedRows === 0) {
                    console.log('‼️ No se ha encontrado el usuario para borrar!');
                    return res.status(404).json({
                        msg: 'No se han encontrado registros'
                    });
                }
                console.log('🔵 Borrado correctamente!');
                res.status(200).json(msg);
            })
            .catch( err => {
                console.error('‼️ Fallo en el borrado!', err);
                res.status(500).json({
                    error: 'Error interno del servidor'
                });
            });
    },
    usuariosPut :  (req, res = response) => {
        conx.modificarUsuario(req.params.dni, req.body.nombre, req.body.clave, req.body.tfno)    
            .then( msg => {
                if (msg.affectedRows === 0) {
                    console.log('‼️ No se ha encontrado el usuario para modificar!');
                    return res.status(404).json({
                        msg: 'No se han encontrado registros'
                    });
                }
                console.log('🔵 Modificado correctamente!');
                res.status(200).json(msg);
            })
            .catch( err => {
                console.error('‼️ Fallo en la modificación!', err);
                res.status(500).json({
                    error: 'Error interno del servidor'
                });
            });
    }

}

export default controlador