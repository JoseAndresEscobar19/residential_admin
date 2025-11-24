import * as z from "zod";

const translations = Object.freeze({
  NAME_MIN_LEN: "Ingrese un texto de al menos 3 caracteres",
  LAST_NAME_MIN_LEN: "Ingrese un texto de al menos 3 caracteres",
  EMAIL_INVALID: "El email ingresado no tienen un formato aceptado. Por favor, corrigelo e intenta de nuevo",
  NATIONAL_ID_MIN_LEN: "La cedula de identidad debe ser de 10 digitos",
  NATIONAL_ID_INVALID: "La cedula de identidad debe contener solo números",
  PASSWORD_MIN_LEN: "La contraseña debe tener mínimo 8 caracteres",
  PASSWORD_UPPERCASE: "La constraseña debe tener al menos una letra mayúscula",
  PASSWORD_NUMBER: "La contraseña debe tener al menos un número",
  PASSWORD_SPECIAL_CHAR: "La contraseña debe tener al menos un caracter especial: @ - _ $ ? ¿",
  USER_EXISTS: "Ya existe un usuario con los datos ingresados",
  USER_CREATION_FAILED: "Hubo un error al crear el usuario. Por favor, intentato nuevamente",
  INVALID_CREDENTIALS: "Credenciales inválidas",
  GENERIC_ERROR: "Hubo un error. Por favor, intentato nuevamente",
})

const UserData = z.object({
  name: z.string().min(3, translations.NAME_MIN_LEN),
  lastName: z.string().min(3, translations.LAST_NAME_MIN_LEN),
  // optional fields
  email: z.email(translations.EMAIL_INVALID).optional(),
});

const UserRegistration = z.object({
  nationalId: z.string()
    .length(10, translations.NATIONAL_ID_MIN_LEN)
    .regex(/^\d+$/, translations.NATIONAL_ID_INVALID),
  password: z.string()
    .min(8, translations.PASSWORD_MIN_LEN)
    .refine(val => /[A-Z]/.test(val), {
      message: translations.PASSWORD_UPPERCASE
    })
    .refine(val => /\d/.test(val), {
      message: translations.PASSWORD_NUMBER
    })
    .refine(val => /[@\-_\$\?¿]/.test(val), {
      message: translations.PASSWORD_SPECIAL_CHAR
    }),
});

const getErrors = (results) => {
  let errorMessages = {};
  const errors = z.flattenError(results.error)
  errorMessages = errors.fieldErrors;
  errorMessages.generic = errors.formErrors;

  return errorMessages;
}

export { UserData, UserRegistration, getErrors, translations }
