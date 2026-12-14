const service = require('../services/event.service');

exports.list = async (req, res) => {
  const result = await service.list(req.validated.query);
  res.json({ success: true, ...result });
};

exports.get = async (req, res) => {
  const data = await service.get(req.validated.params.id);
  res.json({ success: true, data });
};

exports.create = async (req, res) => {
  const data = await service.create({
    ...req.validated.body,
    createdBy: req.user._id
  });

  res.status(201).json({
    success: true,
    message: 'Event created',
    data
  });
};

exports.myEvents = async (req, res) => {
  const data = await service.myEvents(req.user._id);
  res.json({ success: true, data });
};

exports.update = async (req, res) => {
  const data = await service.update(
    req.validated.params.id,
    req.validated.body
  );
  res.json({ success: true, message: 'Event updated', data });
};

exports.publish = async (req, res) => {
  const data = await service.changeStatus(
    req.validated.params.id, 'published'
  );
  res.json({ success: true, message: 'Event published', data });
};

exports.unpublish = async (req, res) => {
  const data = await service.changeStatus(
    req.validated.params.id, 'draft'
  );
  res.json({ success: true, message: 'Event unpublished', data });
};
