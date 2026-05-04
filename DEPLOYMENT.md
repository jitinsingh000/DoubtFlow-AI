# DoubtFlow AI Deployment

## Client

Set these environment variables in the frontend host:

```env
VITE_API_URL=https://your-backend-domain.com/api
```

For local Vite development with same-origin `/api` calls, set:

```env
VITE_API_PROXY_TARGET=http://localhost:5000
```

Build command:

```bash
npm install
npm run build
```

Publish directory:

```text
client/dist
```

## Server

Set these environment variables in the backend host:

```env
PORT=5000
CLIENT_ORIGIN=https://your-frontend-domain.com
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
JWT_SECRET=replace-with-a-long-random-secret
GEMINI_API_KEY=replace-with-your-gemini-api-key
GEMINI_MODEL=gemini-2.5-flash
CHAT_HISTORY_LIMIT=10
```

Start command:

```bash
npm install
npm start
```
