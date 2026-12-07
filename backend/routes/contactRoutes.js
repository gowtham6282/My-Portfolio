import { Router } from "express";
import Contact from "../models/Contact.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body ?? {};

    if (![name, email, message].every(value => typeof value === "string" && value.trim())) {
      return res.status(400).json({ success: false, message: "Please complete all fields." });
    }
    if (name.trim().length > 80 || email.trim().length > 254 || message.trim().length > 3000) {
      return res.status(400).json({ success: false, message: "One or more fields are too long." });
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address." });
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      message: message.trim()
    });
    return res.status(201).json({
      success: true,
      message: "Thanks! Your message has been sent.",
      id: contact._id
    });
  } catch (error) {
    console.error("Contact submission error:", error.message);
    return res.status(500).json({ success: false, message: "Could not send your message. Please try again." });
  }
});

export default router;
