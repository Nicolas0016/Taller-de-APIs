import { Elysia } from "elysia";
import { listarUsuariosRouteSchema } from "../schemas/users.schemas";
import * as usersController from "../controllers/users.controller";
import { authenticator } from "../middlewares/authenticator";
export const usersRoutes = new Elysia()
  .use(authenticator)
  .get("/users", usersController.listarUsuarios, listarUsuariosRouteSchema)
  ;
