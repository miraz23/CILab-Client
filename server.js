const next = require("next");
const http = require("http");

const app = next({
  dev: false,
});

const handle = app.getRequestHandler();

app.prepare()
  .then(() => {
    const server = http.createServer((req, res) => {
      handle(req, res);
    });

    server.listen(process.env.PORT, () => {
      console.log("Next.js application is running.");
    });
  })
  .catch((error) => {
    console.error("Next.js startup failed:", error);
    process.exit(1);
  });