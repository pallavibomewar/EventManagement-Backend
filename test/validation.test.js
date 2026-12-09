const test = require('node:test');
const assert = require('node:assert/strict');

const {
  eventBody,
  eventId,
  listQuery
} = require('../src/validators/event.validator');

const sample = {
  title: 'Conference',
  location: 'Delhi',
  startDate: '2027-02-15T09:00:00Z',
  endDate: '2027-02-15T18:00:00Z',
  capacity: 100,
  ticketPrice: 500
};

test('valid event and defaults', () => {
  const { error, value } = eventBody.validate(sample);

  assert.equal(error, undefined);
  assert.equal(value.capacity, 100);
  assert.equal(value.ticketPrice, 500);
});

test('rejects reversed dates', () => {
  const result = eventBody.validate({
    ...sample,
    endDate: sample.startDate
  });

  assert.ok(result.error);
});

test('rejects client-controlled status', () => {
  const result = eventBody.validate({
    ...sample,
    status: 'published'
  });

  assert.ok(result.error);
});

test('rejects missing body', () => {
  const result = eventBody.validate(undefined);

  assert.ok(result.error);
});

test('rejects invalid ids and pagination', () => {
  assert.ok(eventId.validate({ id: 'bad' }).error);
  assert.ok(listQuery.validate({ limit: 101 }).error);
});









































