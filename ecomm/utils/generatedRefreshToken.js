import jwt from 'jsonwebtoken';

export const genertedRefreshToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.REFRESH_TOKEN_SECRET || 'your-refresh-token-secret',
        { expiresIn: '7d' }
    );
};

export default genertedRefreshToken;
