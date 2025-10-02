const router = require('express').Router();
const UserController = require('../controllers/userController');
const middleware = require('../middleware/middleware');

router.post('/addUser',UserController.addUser);
router.post('/login',UserController.login);
router.get('/getUser',middleware.authenticate,middleware.authorised('task.getUser'),UserController.getUser);

module.exports = router;    