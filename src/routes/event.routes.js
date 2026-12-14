
const router = require('express').Router();
const controller = require('../controllers/event.controller');
const validate = require('../middleware/validate');
const { protect, authorize } = require('../middleware/auth');

const {
  eventBody,
  eventId,
  listQuery
} = require('../validators/event.validator');

const id = validate(eventId, 'params');

// Public event listing
router.get('/', validate(listQuery, 'query'), controller.list);

// Organizer: view own events
router.get(
  '/my-events',
  protect,
  authorize('Organizer'),
  controller.myEvents
);

// Get single event
router.get('/:id', id, controller.get);

// Create event: Organizer or Admin
router.post(
  '/',
  protect,
  authorize('Organizer', 'Admin'),
  validate(eventBody),
  controller.create
);

// Update event
router.put(
  '/:id',
  protect,
  authorize('Organizer', 'Admin'),
  id,
  validate(eventBody),
  controller.update
);

// Publish event
router.patch(
  '/:id/publish',
  protect,
  authorize('Organizer', 'Admin'),
  id,
  controller.publish
);

// Unpublish event
router.patch(
  '/:id/unpublish',
  protect,
  authorize('Organizer', 'Admin'),
  id,
  controller.unpublish
);

module.exports = router;
