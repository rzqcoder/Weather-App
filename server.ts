import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

Bun.serve({
    port: 3000,
    fetch(req) {
        const url = new URL(req.url);

        if (url.pathname === "/weather") {
            const file = Bun.file(path.join(__dirname, "weather.html"));
            return new Response(file, { headers: { "Content-Type": "text/html" } });
        }

        return new Response("Server is running", { status: 200 });
    },
});

console.log("Server running at http://localhost:3000");
