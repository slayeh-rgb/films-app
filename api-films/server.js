const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults(); 
const PORT = process.env.PORT || 3000;

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.use("/movies", (req, res, next) => {
  if (!["POST", "PUT", "PATCH"].includes(req.method)) return next();

  const body = req.body || {};
  const isComplete = req.method !== "PATCH";
  const errors = [];

  const isValidText = (field) =>
    typeof body[field] === "string" && body[field].trim() !== "";

  const isValidNumber = (field) =>
    body[field] !== "" && body[field] !== null && !isNaN(Number(body[field]));

  for (const field of ["titre", "realisateur", "genre", "affiche"]) {
    if (field in body || isComplete) {
      if (!isValidText(field)) {
        errors.push(`The field "${field}" is required.`);
      }
    }
  }

  for (const field of ["annee", "duree", "note"]) {
    if (field in body || isComplete) {
      if (!isValidNumber(field)) {
        errors.push(`The field "${field}" must be a number.`);
      }
    }
  }

  if (
    isValidNumber("note") &&
    (Number(body.note) < 0 || Number(body.note) > 10)
  ) {
    errors.push("The rating must be between 0 and 10.");
  }

  if (
    isValidNumber("annee") &&
    (Number(body.annee) < 1888 ||
      Number(body.annee) > new Date().getFullYear() + 5)
  ) {
    errors.push("The release year is invalid.");
  }

  if (isValidNumber("duree") && Number(body.duree) <= 0) {
    errors.push("The duration must be greater than 0.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  for (const field of ["annee", "duree", "note"]) {
    if (field in body) {
      body[field] = Number(body[field]);
    }
  }

  next();
});

// Register the API routes
server.use(router);

// Start the server
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Movies API is available at http://localhost:${PORT}/movies`);
});
