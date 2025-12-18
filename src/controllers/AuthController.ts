import { Request, Response } from "express";
import { UserService } from "../services/UserService";
import { TOKEN_SECRET } from "../config";
import jwt from "jsonwebtoken";

export class AuthController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  // Registrar un nuevo Usuario
  public register = async (req: Request, res: Response): Promise<any> => {
    try {
      const { user, token } = await this.userService.registerUser(req.body);

      res.cookie("token", token, {
        httpOnly: true,
      });

      res.status(201).json({
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  };

  // Logear un Usuario
  public login = async (req: Request, res: Response): Promise<any> => {
    try {
      const { user, token } = await this.userService.loginUser(req.body);

      res.cookie("token", token, {
        httpOnly: true,
      });

      res.json({
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  };

  // Cerrar sesion de un Usuario
  public logout = (req: Request, res: Response) => {
    res.cookie("token", "", {
      expires: new Date(0),
    });
    return res.sendStatus(204);
  };

  // Obtener el Perfil de un Usuario
  public profile = async (req: Request, res: Response): Promise<any> => {
    try {
      if (!req.user) return res.status(401).json({ message: "Unauthorized" });

      const userFound = await this.userService.getUser(req.user.id);
      if (!userFound) {
        return res.status(400).json({ message: "User not found" });
      }

      return res.json({
        id: userFound._id,
        name: userFound.name,
        email: userFound.email,
        createdAt: userFound.createdAt,
        updatedAt: userFound.updatedAt,
      });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  };

  // Verificar Token
  public verifyToken = async (req: Request, res: Response): Promise<any> => {
    const { token } = req.cookies;

    if (!token) return res.status(401).json({ message: "Unauthorized" });

    jwt.verify(token, TOKEN_SECRET, async (err: any, user: any) => {
      if (err) return res.status(401).json({ message: "Unauthorized" });

      const userFound = await this.userService.getUser(user.id);
      if (!userFound) return res.status(401).json({ message: "Unauthorized" });

      return res.json({
        id: userFound._id,
        name: userFound.name,
        email: userFound.email,
      });
    });
  };
}
