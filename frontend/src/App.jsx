import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TodoList from "./Pages/TodoList";
import AddTodo from "./Pages/AddTodo";
import EditTodo from "./Pages/EditTodo";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/add" element={<AddTodo />} />
        <Route path="/edit/:id" element={<EditTodo />} />
      </Routes>
    </Router>
  );
}
