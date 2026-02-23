# User Registration API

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

*Document created automatically to assist developers and testers.*
