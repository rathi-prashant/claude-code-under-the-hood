# Base44 App

View and edit your app on [Base44.com](http://Base44.com).

Any change pushed to the repo will also be reflected in the Base44 Builder.

## Prerequisites

- [Node.js](https://nodejs.org/) v20 or later
- npm (comes with Node.js)
- [Docker](https://www.docker.com/) (only if running with Docker)

## Environment Variables

Create an `.env.local` file in the project root:

```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=your_backend_url
```

Example:

```
VITE_BASE44_APP_ID=cbef744a8545c389ef439ea6
VITE_BASE44_APP_BASE_URL=https://my-to-do-list-81bfaad7.base44.app
```

## Running Locally (without Docker)

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd claude-code-under-the-hood

# 2. Install dependencies
npm install

# 3. Create .env.local with your environment variables (see above)

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other Commands

```bash
# Production build
npm run build

# Preview the production build locally
npm run preview

# Lint
npm run lint

# Lint with auto-fix
npm run lint:fix

# Type check
npm run typecheck
```

## Running with Docker

```bash
# Build the Docker image (pass your env vars as build args)
docker build \
  --build-arg VITE_BASE44_APP_ID=your_app_id \
  --build-arg VITE_BASE44_APP_BASE_URL=your_backend_url \
  -t base44-app .

# Run the container
docker run -p 8080:8080 base44-app
```

The app will be available at `http://localhost:8080`.

To stop the container:

```bash
docker ps                  # find the container ID
docker stop <container_id>
```

## Publish

Open [Base44.com](http://Base44.com) and click on **Publish**.

## Docs & Support

- Documentation: [Using GitHub](https://docs.base44.com/Integrations/Using-GitHub)
- Support: [Base44 Support](https://app.base44.com/support)
