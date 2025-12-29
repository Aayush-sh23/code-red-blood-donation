const request = require('supertest');
const app = require('../server');

describe('Auth API', () => {
  it('should send OTP', async () => {
    const res = await request(app).post('/api/auth/send-otp').send({ mobile: '+919876543210', role: 'donor' });
    expect(res.statusCode).toEqual(200);
  });
});