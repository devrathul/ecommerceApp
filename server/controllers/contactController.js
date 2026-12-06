const ContactMessage = require("../models/contactMessage");
const { emailPattern } = require("./authenticationController");

const submitContactMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !emailPattern.test(email.trim()) ||
    typeof subject !== "string" ||
    !subject.trim() ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    return res.status(400).json({ message: "Name, valid email, subject, and message are required" });
  }

  const contactMessage = await ContactMessage.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
  });
  return res.status(201).json({ message: "Your message has been received", id: contactMessage.id });
};

module.exports = { submitContactMessage };
