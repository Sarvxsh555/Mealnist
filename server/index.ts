import { createApp } from "./app.js";

const production = process.argv.includes("--production") || process.env.NODE_ENV === "production";
if (production) process.env.NODE_ENV = "production";

// In dev the API always sits on its own port (Vite proxies /api to it), so a PORT
// injected for the web server by tooling can't collide with it. Hosts set PORT in production.
const port = Number(process.env.API_PORT || (production ? process.env.PORT : undefined) || 3001);

createApp().listen(port, () => {
  console.log(`MELANIST ${production ? "production server" : "API"} listening on http://localhost:${port}`);
});
