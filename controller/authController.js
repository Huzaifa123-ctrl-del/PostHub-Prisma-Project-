import prisma from "../DB/db.config.js";
import bcrypt from "bcrypt";

// Show Register Page
export const showRegisterPage = (req, res) => {
  return res.render("auth/register", {
    error: null,
    success: null,
  });
};

// Register User
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Validation
    if (!name?.trim() || !email?.trim() || !password?.trim()) {
      return res.status(400).render("auth/register", {
        error: "All fields are required",
        success: null,
      });
    }

    if (password.length < 8) {
      return res.status(400).render("auth/register", {
        error: "Password must be at least 8 characters",
        success: null,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // 2. Check existing user
    const existingUser = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (existingUser) {
      return res.status(409).render("auth/register", {
        error: "Email already registered",
        success: null,
      });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Create user
    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
      },
    });

    console.log("New user registered:", newUser.id);

    // 5. Success response
    return res.status(201).render("auth/register", {
      error: null,
      success: "Account created successfully!",
    });
  } catch (error) {
    console.error("Register Error:", error);

    // Handle duplicate email race condition
    if (error.code === "P2002") {
      return res.status(409).render("auth/register", {
        error: "Email already registered",
        success: null,
      });
    }

    return res.status(500).render("auth/register", {
      error: "Something went wrong. Please try again.",
      success: null,
    });
  }
};

export const showLoginPage = (req, res) => {
  return res.render("auth/login", {
    error: null,
  });
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).render("auth/login", {
        error: "All fields are required",
      });
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: {
        email: email.trim().toLowerCase(),
      },
    });

    if (!user || !user.password) {
      return res.status(401).render("auth/login", {
        error: "Invalid email or password",
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).render("auth/login", {
        error: "Invalid email or password",
      });
    }

    // Create session
    req.session.userId = user.id;

    req.session.save((error) => {
      if (error) {
        console.error("Session Error:", error);

        return res.status(500).render("auth/login", {
          error: "Unable to login. Please try again.",
        });
      }

      return res.redirect("/");
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).render("auth/login", {
      error: "Something went wrong",
    });
  }
};

export const logoutUser = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.redirect("/");
    }

    res.clearCookie("connect.sid");
    res.redirect("/");
  });
}
