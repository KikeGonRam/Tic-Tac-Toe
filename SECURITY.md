# Seguridad

Si encuentras un fallo, avisa en privado con **Security > Report a vulnerability** en GitHub o escribe a la persona dueña del repositorio. No abras un issue público con los detalles.

Qué conviene saber:

- La configuración de `src/services/firebase.ts` es pública por diseño: identifica el proyecto, no da permisos. Lo que protege la base son las reglas de `database.rules.json`.
- No hay cuentas de usuario. Quien conoce el código de una sala puede leerla y escribir en ella; las reglas limitan qué datos admite, no quién juega cada turno.
- Nunca subas claves de cuentas de servicio, `google-services.json` ni archivos `.env`.
