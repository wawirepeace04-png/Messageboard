const { Router } = require("express");
const indexRouter = Router();

// Sample messages array (Assignment Step 3)
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

// Home route: display all messages (Assignment Step 4)
indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

// New message form route (Assignment Step 5)
indexRouter.get("/new", (req, res) => {
  res.render("form", { title: "New Message" });
});

// Handle form submission (Assignment Steps 6, 8, 9)
indexRouter.post("/new", (req, res) => {
  const messageUser = req.body.messageUser;
  const messageText = req.body.messageText;

  messages.push({
    text: messageText,
    user: messageUser,
    added: new Date(),
  });

  res.redirect("/");
});

// Individual message details route (Assignment Step 11)
indexRouter.get("/message/:id", (req, res) => {
  const messageId = Number(req.params.id);
  const message = messages[messageId];

  if (!message) {
    return res.status(404).send("Message not found");
  }

  res.render("message", { title: "Message Details", message: message });
});

module.exports = indexRouter;