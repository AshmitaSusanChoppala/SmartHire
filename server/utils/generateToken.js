import jwt from 'jsonwebtoken';

const generateToken = (userId, role) => {
    const payload = {
        id : userId,
        role : role,
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '7d'});

    return token;
}

export default generateToken;