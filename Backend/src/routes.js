const express = require('express');
const ongController = require('./controllers/ongController');
const incidentController = require('./controllers/incidentController');
const profileController = require('./controllers/profileController');
const sessionController = require('./controllers/sessionController');

const routes = express.Router();

// Session / Auth
routes.post('/sessions', sessionController.create);

// Organizations / Users
routes.get('/ongs', ongController.index);
routes.post('/ongs', ongController.create);

// User Profile
routes.get('/profile', profileController.index);
routes.get('/profile/me', profileController.show);
routes.put('/profile', profileController.update);

// Incidents / Initiatives
routes.get('/incidents', incidentController.index);
routes.post('/incidents', incidentController.create);
routes.delete('/incidents/:id', incidentController.delete);

// Overall Platform Stats
routes.get('/stats', incidentController.stats);

module.exports = routes;
