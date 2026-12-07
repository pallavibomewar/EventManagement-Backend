
const Event = require('../models/event.model');

function notFound() {
  return Object.assign(new Error('Event not found'), {
    status: 404
  });
}

// Get all events with pagination and optional status filter
async function list({ page, limit, status }) {
  const filter = status ? { status } : {};

  const [data, total] = await Promise.all([
    Event.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    Event.countDocuments(filter)
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}

// Get single event
async function get(id) {
  const event = await Event.findById(id);

  if (!event) {
    throw notFound();
  }

  return event;
}

// Create event
async function create(body) {
  const eventData = {
    ...body,
    availableSeats: body.capacity
  };

  return Event.create(eventData);
}

// Update event
async function update(id, body) {
  const event = await Event.findById(id);

  if (!event) {
    throw notFound();
  }

  // Check that existing seat data is available
  if (event.capacity == null || event.availableSeats == null) {
    throw Object.assign(
      new Error('Existing event needs seat data migration before update'),
      { status: 409 }
    );
  }

  // Calculate seats that are already booked
  const bookedSeats = event.capacity - event.availableSeats;

  // Do not allow capacity below already booked seats
  if (body.capacity < bookedSeats) {
    throw Object.assign(
      new Error('Capacity cannot be less than already booked seats'),
      { status: 400 }
    );
  }

  event.title = body.title;
  event.description = body.description;
  event.location = body.location;
  event.startDate = body.startDate;
  event.endDate = body.endDate;
  event.capacity = body.capacity;
  event.ticketPrice = body.ticketPrice;

  // Preserve already booked seats
  event.availableSeats = body.capacity - bookedSeats;

  await event.save();

  return event;
}

// Publish or unpublish event
async function changeStatus(id, status) {
  const event = await Event.findOneAndUpdate(
    {
      _id: id,
      status: { $ne: status }
    },
    {
      $set: {
        status,
        publishedAt: status === 'published' ? new Date() : null
      }
    },
    {
      new: true,
      runValidators: true
    }
  );

  return event || get(id);
}

module.exports = {
  list,
  get,
  create,
  update,
  changeStatus
};
