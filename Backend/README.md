# Backend API Documentation

This document describes the `/users/register` endpoint which is used to register a new user in the system.

## Endpoint

`POST /users/register`

Located in the `user.routes.js` file under `Backend/routes`.

## Description

Creates a new user with the provided full name, email, and password. The request body is validated using `express-validator` and the password will be hashed before storing. Upon successful registration, the endpoint responds with a JSON Web Token and the created user object (password excluded).

## Request Body

The request must be sent with `Content-Type: application/json` and the body should follow this structure:

```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"   // optional
  },
  "email": "john.doe@example.com",
  "password": "strongpassword"
}
```

### Example Request (curl)

```bash
curl -X POST http://localhost:3000/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": { "firstname": "John", "lastname": "Doe" },
    "email": "john.doe@example.com",
    "password": "strongpassword"
  }'
```

### Field Requirements

- `fullname.firstname` (string, required): at least 3 characters long
- `fullname.lastname` (string, optional): if provided, must be at least 3 characters long
- `email` (string, required): must be a valid email address and at least 5 characters
- `password` (string, required): must be at least 6 characters long

## Response

### Success (201 Created)

```json
{
  "token": "<jwt-token>",
  "user": {
    "_id": "<user-id>",
    "fullname": { "firstname": "John", "lastname": "Doe" },
    "email": "john.doe@example.com",
    "socketId": null
  }
}
```

### Client Error (400 Bad Request)

Returned when validation fails. Response body:

```json
{
  "errors": [
    {
      "msg": "Invalid Email",
      "param": "email",
      "location": "body"
    },
    ...
  ]
}
```

### Server Error (500 Internal Server Error)

Returned when database or other unexpected errors occur.

---

## User Login

`POST /users/login`

### Description

Authenticates an existing user by verifying email and password. If credentials are valid, returns a JWT token and user details.

### Request Body

```json
{
  "email": "john.doe@example.com",
  "password": "strongpassword"
}
```

### Example Request (curl)

```bash
curl -X POST http://localhost:3000/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "strongpassword"
  }'
```

### Responses

#### Success (200 OK)

```json
{
  "token": "<jwt-token>",
  "user": {
    "_id": "<user-id>",
    "fullname": { "firstname": "John", "lastname": "Doe" },
    "email": "john.doe@example.com",
    "socketId": null
  }
}
```

#### Unauthorized (401 Unauthorized)

Returned when email or password are incorrect.

```json
{
  "message": "Invalid email or password"
}
```

---

## Get User Profile

`GET /users/profile`  _(requires authentication via cookie or Authorization header)_

### Description

Returns the data of the currently logged-in user. The request must include a valid JWT in a cookie named `token` or via `Authorization: Bearer <token>` header. The route is protected by the `authUser` middleware.

### Example Request (curl)

```bash
curl http://localhost:3000/users/profile \
  -H "Cookie: token=<jwt-token>"
```

### Response

#### Success (200 OK)

```json
{
  "user": {
    "_id": "<user-id>",
    "fullname": { "firstname": "John", "lastname": "Doe" },
    "email": "john.doe@example.com",
    "socketId": null
  }
}
```

#### Unauthorized (401 Unauthorized)

Missing or invalid token.

```json
{
  "message": "Authentication required"
}
```

---

## Logout User

`GET /users/logout`  _(requires authentication)_

### Description

Clears the authentication cookie and stores the current token in a blacklist collection so it cannot be reused. This is handled by the `authUser` middleware and `logoutUser` controller.

### Example Request (curl)

```bash
curl http://localhost:3000/users/logout \
  -H "Cookie: token=<jwt-token>"
```

### Response

#### Success (200 OK)

```json
{
  "message": "Logged out successfully"
}
```

---

---

*Document created automatically to assist developers and testers.*
