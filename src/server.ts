import { Elysia } from 'elysia'

const SERVER_PORT = process.env.PORT!

const app = new Elysia().get('/', () => 'Hello Elysia').listen(SERVER_PORT)

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
)
