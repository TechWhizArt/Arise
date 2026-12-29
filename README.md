# Arise

Arise is a full-stack project with the React/Vite frontend and Spring Boot backend in one repository.

## Project structure

- `frontend/` — React application, Vite configuration, and npm dependencies
- `backend/` — Spring Boot application, Maven configuration, and Java sources

## Run the frontend

```sh
cd frontend
npm install
npm run dev
```

## Run the backend

```sh
cd backend
./mvnw spring-boot:run
```

On Windows, use `mvnw.cmd` instead of `./mvnw`.
