import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import session from "express-session";
import router from "./routes/userRoutes.js";
import post from "./routes/post.route.js";
import Comment from "./routes/comment.route.js";
import webRouter from "./routes/web.route.js";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);
app.use((req, res, next) => {
  res.locals.sessionUser = req.session.userId || null;
  next();
});
app.use(express.static(path.join(__dirname, "public")));

// Existing API routes
app.use(router);
app.use(post);
app.use(Comment);

// Home
app.use("/", webRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`PostHub running at http://localhost:${PORT}`);
});
