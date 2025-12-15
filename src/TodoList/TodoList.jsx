import Card from "@mui/material/Card";

import Container from "@mui/material/Container";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { TodoContext } from "../Contexts/TodoContexts";
import { useContext, useEffect } from "react";

export default function TodoList() {
  const { todolist, settodolist } = useContext(TodoContext);
  const [alignment, setAligment] = useState("all");
  let filteredTodos = todolist;
  let todoItems = null;
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("todo"));
    if (Array.isArray(data)) {
      settodolist(data);
    }
  }, []);
  const [titles, settitle] = useState("");
  function handleAlignment(event) {
    setAligment(event.target.value);
  }
  const comp = todolist.filter((t) => t.completed === true);
  const notcomp = todolist.filter((t) => t.completed === false);
  if (alignment === "com") {
    filteredTodos = comp;
  } else if (alignment === "notcom") {
    filteredTodos = notcomp;
  } else {
    filteredTodos = todolist;
  }
  todoItems = filteredTodos.map((t) => {
    return (
      <Todo
        key={t.id}
        id={t.id}
        title={t.title}
        description={t.description}
        completed={t.completed}
      />
    );
  });
  return (
    <>
      <Container maxWidth="md">
        <Card
          sx={{ minWidth: 275 }}
          style={{
            maxHeight: "80vh",
            overflowY: "scroll",
            scrollBehavior: "smooth",
          }}
        >
          <CardContent>
            <Typography variant="h1">مهامي</Typography>
            <Divider />
            <ToggleButtonGroup
              value={alignment}
              exclusive
              onChange={handleAlignment}
              aria-label="text alignment"
              style={{ marginTop: "20px" }}
            >
              <ToggleButton value="all" aria-label="left aligned">
                الكل
              </ToggleButton>
              <ToggleButton value="com" aria-label="centered">
                المنجز
              </ToggleButton>
              <ToggleButton value="notcom" aria-label="right aligned">
                غير المنجز
              </ToggleButton>
            </ToggleButtonGroup>
            {todoItems}
            <Grid
              container
              spacing={2}
              style={{
                marginTop: "20px",
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
                textAlign: "right",
              }}
            >
              <Grid item xs={8}>
                <TextField
                  id="outlined-basic"
                  label="عنوان المهمه"
                  variant="outlined"
                  style={{ width: "100%" }}
                  value={titles}
                  onChange={(eve) => {
                    settitle(eve.target.value);
                  }}
                />
              </Grid>

              <Grid item xs={4} sx={{ height: "100%" }}>
                <Button
                  variant="contained"
                  style={{ width: "100%", height: "100%" }}
                  onClick={() => {
                    const s = [
                      ...todolist,
                      {
                        id: uuidv4(),
                        title: titles,
                        description: "",
                        completed: false,
                      },
                    ];
                    settodolist(s);
                    localStorage.setItem("todo", JSON.stringify(s));
                    settitle("");
                  }}
                  disabled={titles.trim() === ""}
                >
                  اضافه
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
