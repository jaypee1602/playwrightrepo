import 'dotenv/config';

export const USERS = {
    valid: {
        email: process.env.VALID_USERNAME || 'valid@example.com',
        password: process.env.VALID_PASSWORD || 'ValidPassword123!'
    },
    invalid: {
        email: 'invalid@example.com',
        password: 'WrongPassword123!'
    }
};
