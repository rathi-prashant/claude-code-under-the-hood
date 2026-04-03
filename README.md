# Claude Code — Under the Hood

The entire source code leaked via an npm sourcemap — here is everything we found.

Curated by **Prashant Rathi**

![Preview](assets/preview.png)

---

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

## Running Locally (without Docker)

```bash
# Clone the repository
git clone https://github.com/rathi-prashant/claude-code-under-the-hood.git
cd claude-code-under-the-hood

# Install dependencies
npm install

# Create .env.local with your environment variables (see above)

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other Commands

```bash
npm run build       # Production build
npm run preview     # Preview the production build
npm run lint        # Lint
npm run lint:fix    # Lint with auto-fix
npm run typecheck   # Type check
```

## Running with Docker

```bash
# Build the Docker image
docker build \
  --build-arg VITE_BASE44_APP_ID=your_app_id \
  --build-arg VITE_BASE44_APP_BASE_URL=your_backend_url \
  -t claude-code-under-the-hood .

# Run the container
docker run -p 8080:8080 claude-code-under-the-hood
```

The app will be available at `http://localhost:8080`.

To stop the container:

```bash
docker ps                  # find the container ID
docker stop <container_id>
```

---

Built using [Base44](https://base44.com)
