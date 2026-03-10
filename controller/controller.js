const Student = require('../model/model');

exports.createStudent = async (req, res) => {
  try {
    const { name, email } = req.body;

    const student = await Student.create({
      name,
      email
    });

    res.status(201).json(student);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};