const Tutorial = require("../models/tutorial.model.js");

const create = (req, res) => {
  if (!req.body) {
    res.status(400).send({
      message: "Content cannot be empty"
    });
    return;
  }

  const tutorial = new Tutorial({
    title: req.body.title,
    description: req.body.description,
    published: req.body.published || false
  });

  Tutorial.create(tutorial, (err, data) => {
    if (err)
      res.status(500).send({
        message: err.message
      });
    else res.send(data);
  });
};

const findAll = (req, res) => {
  Tutorial.getAll((err, data) => {
    if (err)
      res.status(500).send({
        message: err.message
      });
    else res.send(data);
  });
};

const findOne = (req, res) => {
  const id = req.params.id;

  Tutorial.findById(id, (err, data) => {
    if (err) {
      res.status(404).send({
        message: "Tutorial not found"
      });
    } else res.send(data);
  });
};

const update = (req, res) => {
  const id = req.params.id;
  Tutorial.updateById(id, new Tutorial(req.body), (err, data) => {
    if (err) {
      res.status(404).send({ message: "Tutorial not found" });
    } else {
      res.send(data);
    }
  });
};

const remove = (req, res) => {
  const id = req.params.id;

  Tutorial.remove(id, (err, data) => {
    if (err) {
      res.status(404).send({ message: "Tutorial not found" });
    } else {
      res.send({ message: "Tutorial was deleted successfully!" });
    }
  });
};

module.exports = {
  create,
  findAll,
  findOne,
  update,
  remove,
};