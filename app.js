import express from 'express';
import {db} from './data.js';

const app = express();
const PORT = 3000;
app.use(express.json());

//recursos peliculas
app.get('/peliculas', (req, res) => {
    res.json(db.cartelera);
});
app.get('/peliculas/:id', (req, res) => {
    const peliculaId = parseInt(req.params.id);
    const pelicula = db.cartelera.find(p => p.id === peliculaId);
    if (pelicula) {
        res.json(pelicula);
    } else {
        res.status(404).json({ error: 'Película no encontrada' });
    }
});
app.post('/peliculas', (req, res) => {
    const nuevaPelicula = {
        id: db.cartelera.length + 1,
        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        duracion: req.body.duracion
    };
    db.cartelera.push(nuevaPelicula);
    res.status(201).json(nuevaPelicula);
});

app.put('/peliculas/:id', (req, res) => {
    const peliculaId = parseInt(req.params.id);
    const pelicula = db.cartelera.find(p => p.id === peliculaId);
    if (pelicula) {
        pelicula.titulo = req.body.titulo || pelicula.titulo;
        pelicula.descripcion = req.body.descripcion || pelicula.descripcion;
        pelicula.duracion = req.body.duracion || pelicula.duracion;
        res.json(pelicula);
    } else {
        res.status(404).json({ error: 'Película no encontrada' });
    }
});
app.delete('/peliculas/:id', (req, res) => {
    const peliculaId = parseInt(req.params.id);
    const index = db.cartelera.findIndex(p => p.id === peliculaId);
    if (index !== -1) {
        db.cartelera.splice(index, 1);
        res.json({ message: 'Película eliminada' });
    } else {
        res.status(404).json({ error: 'Película no encontrada' });
    }
});

//recursos sesiones
app.get('/sesiones', (req, res) => {
    res.json(db.sesiones);
}
);
app.get('/sesiones/:id', (req, res) => {
    const sesionId = parseInt(req.params.id);
    const sesion = db.sesiones.find(s => s.id === sesionId);
    if (sesion) {
        res.json(sesion);
    } else {
        res.status(404).json({ error: 'Sesión no encontrada' });
    }
});
app.post('/sesiones', (req, res) => {
    const nuevaSesion = {
        id: db.sesiones.length + 1,
        peliculaId: req.body.peliculaId,
        fecha: req.body.fecha,
        hora: req.body.hora
    };
    db.sesiones.push(nuevaSesion);
    res.status(201).json(nuevaSesion);
});
app.put('/sesiones/:id', (req, res) => {
    const sesionId = parseInt(req.params.id);
    const sesion = db.sesiones.find(s => s.id === sesionId);
    if (sesion) {
        sesion.peliculaId = req.body.peliculaId || sesion.peliculaId;
        sesion.fecha = req.body.fecha || sesion.fecha;
        sesion.hora = req.body.hora || sesion.hora;
        res.json(sesion);
    } else {
        res.status(404).json({ error: 'Sesión no encontrada' });
    }
});
app.delete('/sesiones/:id', (req, res) => {
    const sesionId = parseInt(req.params.id);
    const index = db.sesiones.findIndex(s => s.id === sesionId);
    if (index !== -1) {
        db.sesiones.splice(index, 1);
        res.json({ message: 'Sesión eliminada' });
    } else {
        res.status(404).json({ error: 'Sesión no encontrada' });
    }
});



app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});

