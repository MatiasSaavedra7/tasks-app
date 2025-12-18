import bcrypt from "bcryptjs";
import { UserRepository } from "../repositories/UserRepository";
import IUser from "../interfaces/IUser";
import { createAccessToken } from "../libs/jwt";

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  public async registerUser(
    userData: Partial<IUser>
  ): Promise<{ user: IUser; token: string }> {
    const { email, password, name, surname } = userData;

    // Verificar si el correo ya esta registrado en la base de datos
    const userFound = await this.userRepository.findByEmail(email!);

    if (userFound) {
      throw new Error("El email ya está en uso");
    }

    // Encriptar la contraseña
    const passwordHash = await bcrypt.hash(password!, 10);

    // Guardar el Usuario en la base de datos
    const newUser = await this.userRepository.createUser({
      name,
      surname,
      email,
      password: passwordHash,
    });

    // Crear Token de acceso para iniciar sesion automaticamente al Usuario
    const token = await createAccessToken({ id: newUser._id });

    return { user: newUser, token: token as string };
  }

  public async loginUser(
    userData: Partial<IUser>
  ): Promise<{ user: IUser; token: string }> {
    const { email, password } = userData;

    // Verificar el correo
    const userFound = await this.userRepository.findByEmail(email!);
    
    if (!userFound) {
      throw new Error("Usuario no encontrado");
    }

    // Comparar la contraseña ingresada con la contraseña almacenada en base de datos
    const isMatch = await bcrypt.compare(password!, userFound.password);
    if (!isMatch) {
      throw new Error("Contraseña incorrecta");
    }

    // Crear Token de acceso
    const token = await createAccessToken({ id: userFound._id });

    return { user: userFound, token: token as string };
  }

  public async getUser(id: string): Promise<IUser | null> {
    return await this.userRepository.getUser(id);
  }
}
