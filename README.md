# Echo Project

This is a full-stack application with an Express backend and a React frontend.

## How to Run Local (with Docker)

You don't need to go into subfolders or find Dockerfiles. Just run:

```bash
npm run docker:up
```

This will:
1. Build the backend image.
2. Build the frontend image (using Nginx).
3. Connect them together.
4. Open at `http://localhost:3000`.

## Other Commands

- **Stop everything**: `npm run docker:stop`
- **Push to Docker Hub**: `npm run docker:push`

## Deployment

The project is pre-configured for **Render** via the `render.yaml` file. Just connect this repo to Render and it will deploy both services automatically.
