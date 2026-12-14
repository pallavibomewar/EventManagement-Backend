const router = require('express').Router();
const controller = require('../controllers/event.controller');
const validate = require('../middleware/validate');
const { protect, authorize } = require('../middleware/auth');

const { eventBody, eventId, listQuery } = require('../validators/event.validator');

const id = validate(eventId, 'params');
const canManageEvents = [protect, authorize('Organizer', 'Admin')];

router.get('/', validate(listQuery, 'query'), controller.list);
router.get('/:id', id, controller.get);

router.post('/', ...canManageEvents, validate(eventBody), controller.create);
router.put('/:id', ...canManageEvents, id, validate(eventBody), controller.update);
router.patch('/:id/publish', ...canManageEvents, id, controller.publish);
router.patch('/:id/unpublish', ...canManageEvents, id, controller.unpublish);

module.exports = router;
