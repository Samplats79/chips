const express = require('express');
const router = express.Router();
const todosController = require('../../../controllers/api/v1/todos');

// GET = haal alle todos op (niets veranderen, gewoon kijken)
router.get( '/' , todosController.getAll);

// POST = een nieuwe todo toevoegen (iets maken)
router.post( '/' , todosController.create);

// DELETE = iets verwijderen (todo verwijderen)
router.delete( '/' ,todosController.remove);

// PUT = iets volledig updaten/vervangen (todo aanpassen)
router.put( '/' , todosController.update);

module.exports = router;