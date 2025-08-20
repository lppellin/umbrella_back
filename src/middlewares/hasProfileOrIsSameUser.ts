import { NextFunction, Request, Response } from "express"
import jwt from "jsonwebtoken"
import { UserProfile } from "../entities/User"

const hasProfileOrIsSameUser = (profile: UserProfile) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization?.split(" ")[1] ?? ""
            if (!token) {
                res.status(401).json("Token inválido!")
                return
            }

            const payload = jwt.verify(token, process.env.JWT_SECRET ?? "") as any

            if (payload.profile as UserProfile !== profile && payload.id !== +req.params.id) {
                console.log("payload", payload)
                console.log("req.params.id", req.params.id)
                res.status(401).json({ message: "Usuário não possui autorização para acessar este recurso!" })
                return
            }

            next()
        } catch (ex) {
            res.status(401).json("Token inválido!")
        }
    }
}

export default hasProfileOrIsSameUser