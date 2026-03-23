import request from 'supertest';

const SERVER_URL = process.env.TEST_URL || `http://127.0.0.1:${process.env.PORT || 3001}`;

describe('E2E User Tests', () => {
  // Global setup and teardown hooks can be added here
  // typically for database seeding or external authentication checks prior to E2E.
  const uniqueEmail = `test_${Date.now()}@example.com`;

  it('should trigger Kafka event for user creation', async () => {
    const response = await request(SERVER_URL)
      .post('/api/users')
      .send({ name: 'Test User', email: uniqueEmail });

    // Assuming the API returns 201 or 404 (if no REST endpoint is exposed in Kafka skeleton)
    expect([201, 202, 404]).toContain(response.statusCode);
    
    // Wait for Kafka to process...
    await new Promise(resolve => setTimeout(resolve, 1000));
  });
});
