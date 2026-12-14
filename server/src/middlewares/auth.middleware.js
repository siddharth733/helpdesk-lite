import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    console.log(token)
    if (!token) {
        return res.status(401).json({ success: false, message: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log(decoded, 'decoded')
        if (!decoded) {
            req.cookies.token = null; // Clear the token cookie
            return res.status(401).json({ success: false, message: 'Invalid token' });
        }
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error, 'error token')
        req.cookies.token = null; // Clear the token cookie
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

export default authMiddleware;