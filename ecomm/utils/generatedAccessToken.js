import jwt from 'jsonwebtoken';

export const generatedAccessToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.ACCESS_TOKEN_SECRET || 'your-access-token-secret',
        { expiresIn: '15m' }
    );
};

export default generatedAccessToken;
