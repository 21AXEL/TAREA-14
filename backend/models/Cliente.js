import mongoose from 'mongoose';

const trabajoSchema = new mongoose.Schema({
  tipo: String,
  descripcion: String,
  apenomCliente: String,
  costo: Number,
  fecha: Date
});

const clienteSchema = new mongoose.Schema({
  apellidos: String,
  nombres: String,
  fechaNacimiento: Date,
  sexo: String,
  peso: Number,
  correo: String,
  trabajos: [trabajoSchema]
});

export default mongoose.model('Cliente', clienteSchema);