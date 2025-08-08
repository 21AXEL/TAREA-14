import express from 'express';
import {
  obtenerClientes, crearCliente, obtenerClientesxId,
  eliminarCliente, actualizarCliente, agregaTrabajos, getTrabajos
} from '../controllers/clienteController.js';

const router = express.Router();

router.get('/', obtenerClientes);
router.post('/', crearCliente);
router.get('/getTrabajos', getTrabajos);
router.get('/:id', obtenerClientesxId);
router.delete('/', eliminarCliente);
router.put('/', actualizarCliente);
router.post('/agregaTrabajos', agregaTrabajos);

export default router;