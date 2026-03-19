const request = require('supertest');
const app = require('../src/app');

describe('Task API Health Check', () => {
  it('should return health status UP', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('UP');
  });
});