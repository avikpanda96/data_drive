# Which code goes where? (Quick guide)

- **routes/**: map HTTP endpoints -> controllers. No business logic.
- **controllers/**: parse req, call services, return responses or errors.
- **services/**: business logic, DB operations, transformations. Pure functions where possible.
- **models/**: Mongoose schemas.
- **middlewares/**: reusable request-layer logic (auth, validation, logging).
- **config/**: DB, other configuration.
- **uploads/**: file storage (not in repo; generated at runtime).

This scaffold includes examples for each folder for Users, Folders, and Files.
