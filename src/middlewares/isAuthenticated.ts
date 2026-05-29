import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";

interface Payload {
    sub: string;
}

export function isAuthenticated(req: Request, res: Response, next: NextFunction) {
    const authToken = req.headers.authorization;

    if (!authToken) {
        return res.status(401).json({ error: "Token not provided." });
    }

    const [, token] = authToken.split(" ");

    try {
        const decoded = verify(token!, process.env.JWT_SECRET as string);

        const { sub } = decoded as Payload;

        req.user_id = sub;
    } catch (err) {
        return res.status(401).json({ error: "Invalid token." });
    }

    return next();
}