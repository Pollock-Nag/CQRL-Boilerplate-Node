# CQRS Layered Architecture (TypeScript, Express, MongoDB)

Minimal, scalable backend boilerplate using CQRS and a three-layer architecture: Core, Infrastructure, Application.

## Setup
- Node.js >= 18, MongoDB running
- Install: `npm install`
- Configure: copy `.env.example` to `.env`
- Dev: `npm run dev`
- Build: `npm run build` then `npm start`

## Structure
```
src/
  application/
    commands/create-user/{CreateUserCommand.ts, CreateUserHandler.ts}
    queries/get-user/{GetUserQuery.ts, GetUserHandler.ts}
    controllers/UserController.ts
    middlewares/errorHandler.ts
    routes/index.ts
  core/
    domain/entities/User.ts
    domain/value-objects/Email.ts
    domain/aggregates/UserAggregate.ts (optional placeholder)
    repositories/UserRepository.ts
    services/UserService.ts
    events/UserCreated.ts
  infrastructure/
    configurations/mongodb.ts
    datasources/MongoDataSource.ts (optional placeholder)
    repositories/UserMongoRepository.ts
    mappers/UserMapper.ts
  server.ts
```