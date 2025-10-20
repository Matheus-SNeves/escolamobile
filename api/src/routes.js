const express = require('express');
const router = express.Router();

const professor = require('./controllers/professores');
const turma = require('./controllers/turmas');
const atividade = require('./controllers/atividades');

router.post('/login', professor.login); 

router.get('/professores', professor.read);
router.post('/professores', professor.create);
router.put('/professores/:id', professor.update);
router.delete('/professores/:id', professor.del);

router.get('/turmas', turma.read);
router.post('/turmas', turma.create);
router.put('/turmas/:id', turma.update);
router.delete('/turmas/:id', turma.del);

router.get('/atividades', atividade.read);
router.post('/atividades', atividade.create);
router.put('/atividades/:id', atividade.update);
router.delete('/atividades/:id', atividade.del);


module.exports = router;