module.exports = app => {
  const tutorials = require("../controllers/tutorial.controller.js");

  app.post("/api/tutorials", tutorials.create);
  app.get("/api/tutorials", tutorials.findAll);
  app.get("/api/tutorials/:id", tutorials.findOne);
  app.put("/api/tutorials/:id", tutorials.update); 
  app.delete("/api/tutorials/:id", tutorials.remove); 
};