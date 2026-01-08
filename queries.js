const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const Todo = require('./models/todo.js');

const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
  await runQueries()
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');
  process.exit();
};

const runQueries = async () => {
  console.log('Queries running.')
  //await readDocuments();
  //await readDocument();
  //await readDocument2();
  //await updateTodo();
  await deleteTodo()
};

connect()
/*------------------------------ Query Functions -----------------------------*/
const createTodo = async () => {
  const todoData = {
    text: 'Learn JS',
    isComplete: false,
  };
  const todo = await Todo.create(todoData);
  console.log('new todo:', todo);
}

// reading a document/documents
const readDocuments = async () => {
  // find() - this will retrieve all docs from the collection 
  const todos = await Todo.find({});
  // returns an array of document objects
  console.log('retrieve all', todos);
}

// read one document using the ID
const readDocument = async () => {
  const todo = await Todo.findById('695e7fc127b4a902dd336aaf')
  // findById returns a document object
  console.log('Retrieve one document', todo);
}

// read one document using another identifier
const readDocument2 = async () => {
  const todo = await Todo.findOne({ text: "Learn CSS" })
  console.log('retrieve css', todo);
}

// Updating with a model
// queries.js

const updateTodo = async () => {
  const id = '695e7fc127b4a902dd336aaf';
  const updatedTodo = await Todo.findByIdAndUpdate(
    id,
    { isComplete: true },
    { new: true }
  );
  console.log("Updated todo:", updatedTodo);
};

const deleteTodo = async () => {
  const id = '695e7fc127b4a902dd336aaf';
  const removedTodo = await Todo.findByIdAndDelete(id);
  console.log('Removed todo:', removedTodo)
}



