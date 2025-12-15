import React from "react";
import CardContent from "@mui/material/CardContent";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import Grid from "@mui/material/Grid";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { TodoContext } from "../Contexts/TodoContexts";
import { useContext } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useState } from "react";
export default function Todo(pro) {
  const { todolist, settodolist } = useContext(TodoContext);
  const [open, setOpen] = useState(false);
  const [openE, setOpenE] = useState(false);
  const [titlee, settitlee] = useState(pro.title);
  const [descriptioneee, setdescriptione] = useState(pro.description);
  function handleDelete() {
    setOpen(true);
  }
  function check() {
    console.log("pro.id", pro.id);
    const u = todolist.map((t) => {
      if (t.id === pro.id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    settodolist(u);
    localStorage.setItem("todo", JSON.stringify(u));
  }

  return (
    <div>
      <Dialog
        style={{ direction: "rtl" }}
        open={openE}
        onClose={() => setOpen(false)}
      >
        <DialogTitle>هل تريد تعديل البيانات</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            value={titlee}
            margin="dense"
            id="name"
            name="title"
            label="عنوان"
            type="text"
            fullWidth
            variant="standard"
            onChange={(e) => {
              settitlee(e.target.value);
            }}
          />
          <TextField
            autoFocus
            value={descriptioneee}
            margin="dense"
            id="name"
            name="description"
            label="الوصف"
            type="text"
            fullWidth
            variant="standard"
            onChange={(e) => {
              setdescriptione(e.target.value);
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpenE(false);
            }}
          >
            الغاء
          </Button>
          <Button
            type="submit"
            form="subscription-form"
            onClick={() => {
              const upd = todolist.map((t) => {
                if (t.id == pro.id) {
                  return {
                    ...t,
                    title: titlee,
                    description: descriptioneee,
                  };
                } else {
                  return t;
                }
              });

              {
                console.log("upd", upd);
              }
              settodolist(upd);
              localStorage.setItem("todo", JSON.stringify(upd));
              setOpenE(false);
            }}
          >
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        style={{ direction: "rtl" }}
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل تريد حذف المهام؟"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            عند ضغط على موافق لا يمكنك ارجاع المهمه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpen(false);
            }}
          >
            اغلاق
          </Button>
          <Button
            autoFocus
            onClick={() => {
              const u = todolist.filter((t) => {
                return t.id != pro.id;
              });
              settodolist(u);
              localStorage.setItem("todo", JSON.stringify(u));
            }}
          >
            نعم{" "}
          </Button>
        </DialogActions>
      </Dialog>
      <Container maxWidth="md">
        <Card
          className="cardtodo"
          sx={{ minWidth: 275, backgroundColor: "#2e1b96ff", color: "white" }}
        >
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={8}>
                <h2
                  style={{
                    textAlign: "right",
                    textDecoration: pro.completed ? "line-through" : "none",
                  }}
                >
                  {pro.title}
                </h2>
                <p style={{ textAlign: "right" }}>{pro.description}</p>
              </Grid>
              <Grid
                item
                xs={4}
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  alignItems: "center",
                }}
              >
                <IconButton
                  className="iconBu"
                  style={{
                    background: pro.completed ? "green" : "white",
                    border: "2px solid green",
                    color: pro.completed ? "black" : "green",
                    borderRadius: "50%",
                  }}
                  onClick={() => {
                    check();
                  }}
                >
                  <CheckIcon />
                </IconButton>
                <IconButton
                  onClick={() => {
                    setOpenE(true);
                  }}
                  className="iconBu"
                  style={{
                    background: "white",
                    border: "2px solid blue",
                    color: "blue",
                    borderRadius: "50%",
                  }}
                >
                  <ModeEditOutlineOutlinedIcon />
                </IconButton>
                <IconButton
                  className="iconBu"
                  style={{
                    background: "white",
                    border: "2px solid red",
                    color: "red",
                    borderRadius: "50%",
                  }}
                  onClick={handleDelete}
                >
                  <DeleteOutlineOutlinedIcon />
                </IconButton>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
