import { NextFunction, Request, Response } from "express"
import jwt from "jsonwebtoken"
import { UserProfile } from "../entities/User"

const isDriverOrBranch = (profiles: UserProfile[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization?.split(" ")[1] ?? ""
            if (!token) {
                res.status(401).json("Token inválido!")
                return
            }

            const payload = jwt.verify(token, process.env.JWT_SECRET ?? "") as any
            for(const profile of profiles) {
                if (payload.profile as UserProfile === profile) {
                    req.userId = payload.id
                    req.userProfile = payload.profile
                    next()
                    return
                }
            }
            res.status(403).json({ message: "Usuário não possui autorização para acessar este recurso!" })
        } catch (ex) {
            res.status(401).json("Token inválido!")
        }
    }
}

export default isDriverOrBranch;