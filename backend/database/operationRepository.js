import bcrypt from 'bcrypt'
import { PrismaClient } from '@prisma/client'
import { UserRegistration, getErrors, translations } from '../validations/validationSchemas.js'
import { SALT_ROUNDS } from '../configs.js';

const prisma = new PrismaClient()

export class UserRepository {
  static async create({ nationalId, password }) {
    const userExists = await prisma.user.findFirst({ where: { nationalId } });
    if (userExists) {
      return { success: false, errors: { generic: [translations.USER_EXISTS] } }
    }
    const userValidated = UserRegistration.safeParse({ nationalId, password })
    if (userValidated.success) {
      const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
      try {
        const newUser = await prisma.user.create({
          data: {
            nationalId,
            password: hashedPassword,
          },
        })
        const { password: _, ...returnUser } = newUser;
        return { success: true, data: { user: { ...returnUser } } }
      } catch (error) {
        return { success: false, errors: { generic: [translations.USER_CREATION_FAILED] } }
      }
    } else {
      return { success: false, errors: getErrors(userValidated) }
    }
  }

  static async login({ nationalId, password }) {
    const user = await prisma.user.findFirst({ where: { nationalId } });
    if (!user) {
      return { success: false, errors: { generic: [translations.INVALID_CREDENTIALS] } }
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return { success: false, errors: { generic: [translations.INVALID_CREDENTIALS] } }
    }
    const { password: _, ...returnUser } = user;
    return { success: true, data: { user: { ...returnUser } } }
  }
}