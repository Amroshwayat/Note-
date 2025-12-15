import logo from "./logo.svg";
import "./App.css";
import AddIcon from "@mui/icons-material/Add";
import TodoList from "./TodoList/TodoList";
import { TodoContext } from "./Contexts/TodoContexts";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

function App() {
  const [todolist, settodolist] = useState([]);

  return (
    <TodoContext.Provider value={{ todolist, settodolist }}>
      <div
        className="App"
        style={{
          fontFamily: "A",
          background: "black",
          height: "100vh",
          alignItems: "center",
          display: "flex",
          justifyContent: "center",
          direction: "rtl",
          flexDirection: "column",
        }}
      >
        <TodoList />
      </div>
    </TodoContext.Provider>
  );
}

export default App;
