# Architecture overview

- **Express** app with route modules for auth, files, folders.
- **Controllers** handle HTTP, call **services** for business logic.
- **Services** interact with Mongoose models (ORM).
- **Models** are Mongoose schemas.
- **Middlewares** handle authentication (JWT).
- **File uploads** are stored on disk (uploads/) and referenced in DB.

Flow example: POST /api/files/upload
-> auth middleware verifies JWT
-> multer stores file on disk
-> file.controller calls file.service.saveFileRecord
-> response returned
