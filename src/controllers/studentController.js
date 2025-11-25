// Controller layer. This will attempt to use the Mongoose model if mongoose is connected.
// If Mongoose is not connected, it will use a simple in-memory store so the API remains usable.

const mongoose = require('mongoose');
let StudentModel;
try {
  StudentModel = require('../models/student');
} catch (err) {
  StudentModel = null;
}

// In-memory fallback store
const inMemoryStore = {
  items: [],
  nextId: 1
};

function isDbConnected() {
  // mongoose.connection.readyState: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  return mongoose && mongoose.connection && mongoose.connection.readyState === 1 && StudentModel;
}

async function getAllStudents(req, res) {
  if (isDbConnected()) {
    const students = await StudentModel.find().lean();
    return res.json(students);
  }

  // in-memory fallback
  return res.json(inMemoryStore.items);
}

async function getStudentById(req, res) {
  const { id } = req.params;
  if (isDbConnected()) {
    const student = await StudentModel.findById(id).lean();
    if (!student) return res.status(404).json({ message: 'Student not found' });
    return res.json(student);
  }

  // in-memory fallback (ids stored as strings)
  const found = inMemoryStore.items.find((s) => String(s.id) === String(id));
  if (!found) return res.status(404).json({ message: 'Student not found (in-memory)' });
  return res.json(found);
}

async function createStudent(req, res) {
  const { firstName, lastName, email, age } = req.body;
  if (!firstName || !lastName || !email) {
    return res.status(400).json({ message: 'firstName, lastName and email are required' });
  }

  if (isDbConnected()) {
    const created = await StudentModel.create({ firstName, lastName, email, age });
    return res.status(201).json(created);
  }

  // in-memory fallback
  const newStudent = {
    id: String(inMemoryStore.nextId++),
    firstName,
    lastName,
    email,
    age: age || null,
    createdAt: new Date().toISOString()
  };
  inMemoryStore.items.push(newStudent);
  return res.status(201).json(newStudent);
}

async function updateStudent(req, res) {
  const { id } = req.params;
  const { firstName, lastName, email, age } = req.body;

  // For PUT we require the main fields to be present (full update)
  if (!firstName || !lastName || !email) {
    return res.status(400).json({ message: 'firstName, lastName and email are required for PUT' });
  }

  if (isDbConnected()) {
    try {
      const updated = await StudentModel.findByIdAndUpdate(
        id,
        { firstName, lastName, email, age },
        { new: true, runValidators: true }
      ).lean();
      if (!updated) return res.status(404).json({ message: 'Student not found' });
      return res.json(updated);
    } catch (err) {
      return res.status(400).json({ message: 'Invalid data or id', error: err.message });
    }
  }

  // in-memory fallback
  const idx = inMemoryStore.items.findIndex((s) => String(s.id) === String(id));
  if (idx === -1) return res.status(404).json({ message: 'Student not found (in-memory)' });

  const updatedStudent = {
    ...inMemoryStore.items[idx],
    firstName,
    lastName,
    email,
    age: typeof age !== 'undefined' ? age : inMemoryStore.items[idx].age
  };
  inMemoryStore.items[idx] = updatedStudent;
  return res.json(updatedStudent);
}

async function deleteStudent(req, res) {
  const { id } = req.params;
  if (isDbConnected()) {
    const deleted = await StudentModel.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Student not found' });
    return res.json({ message: 'Deleted', id: deleted._id });
  }

  // in-memory fallback
  const idx = inMemoryStore.items.findIndex((s) => String(s.id) === String(id));
  if (idx === -1) return res.status(404).json({ message: 'Student not found (in-memory)' });
  inMemoryStore.items.splice(idx, 1);
  return res.json({ message: 'Deleted (in-memory)', id });
}

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};