const db=require('../connection/connection');
const Student = require('../model/model');

exports.createStudent = async (req, res) => {
  try {
    const { name, email } = req.body;

    const student = await Student.create({
      name:name,
      email:email
    });

    res.status(201).json({ message: 'Student is created successfully', student });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    await student.update({
      name: name,
      email: email
    });

    res.json({ message: 'Student is updated successfully', student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.destroy({
      where: {
        id: id
      }
    });

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student is deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
