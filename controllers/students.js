const Student = require('../models/student.js')



const create = async (req, res) => {
  try {
    const createdStudent = await Student.create(req.body)
    res.status(201).json(createdStudent)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

const index = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 })
    res.json(students)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const show = async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId)

    if (!student) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.json(student)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


const update = async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.studentId,
      req.body,
      { new: true, runValidators: true }
    )

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.json(updatedStudent)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

const deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(
      req.params.studentId
    )

    if (!deletedStudent) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.json(deletedStudent)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}






module.exports = {
    create,index,show,update,deleteStudent,
}

