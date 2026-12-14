
// Get all published events with pagination
async function list({ page, limit }) {
  const filter = { status: 'published' };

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
