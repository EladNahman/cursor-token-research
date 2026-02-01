const express = require("express");

const app = express();
app.use(express.json({ limit: "1mb" }));

app.post("/ingest", (req, res) => {
	console.log("---- /ingest ----");
	console.log(new Date().toISOString());
	console.dir(req.body, { depth: null });
	console.log("-----------------");
	res.status(204).end();
});

app.listen(8787, "127.0.0.1", () => {
	console.log("Listening on http://127.0.0.1:8787");
});

