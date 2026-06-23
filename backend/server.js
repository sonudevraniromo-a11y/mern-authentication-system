require("dotenv").config();
const express = require("express");
const cors = require("cors");
const User = require("./models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const authMiddleware = require("./middleware/authMiddleware");
const connectDB = require("./config/db");
const user = require("./models/user");
const {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
} = require("./services/tokenService");
const helmet = require("helmet") ;

const {
  login,
  register,
  refresh,
  profile,
} = require("./controllers/authController");
const router = require("./routes/authRoutes") ;
const userRoutes = require("./routes/userRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const morgan = require("morgan") ;


const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use(helmet());
app.use(morgan("dev"))

app.use(errorMiddleware);
app.use("/api/auth" , router ) ;
app.use("/api/user" , userRoutes ) ;



connectDB();

app.get("/", (req, res) => {
  res.send("backend Running ... ");
});


app.post("/login",login);

app.post("/register", register);

app.get("/profile", authMiddleware, profile );

app.post("/refresh", refresh );

app.listen(5000, () => {
  console.log("server port is running at 5000 ");
});