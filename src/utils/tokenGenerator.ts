import jwt, { Algorithm } from "jsonwebtoken";
import { User } from "../entities/User";

const tokenGenerator = (user: User): string => {
  const payload = { id: user.id, profile: user.profile };

  const secret = process.env.JWT_SECRET || "default_secret";

  const options = { expiresIn: 3600, algorithm: "HS256" as Algorithm };

  return jwt.sign(payload, secret, options);
};

export default tokenGenerator;
