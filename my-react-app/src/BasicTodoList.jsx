import { useState } from "react";
import "./BasicTodoList.css";
import { useNavigate } from "react-router-dom";

function BasicTodoList() {
    const [task, setTask] = useState("")
    const [showList, setList] = useState([])
    const [editIndex, setEditIndex] = useState(null);
    const [editValue, setEditValue] = useState("");

    const navigate = useNavigate();

    const handleList = (e) => {
        setTask(e.target.value)
    }

    const handleSubmitList = (e) => {
        e.preventDefault();
        setTask("");
    }

    const addTasks = () => {
        if (task.trim() === "") return;

        setList([...showList, task])
        setTask("");
    }

    const deleteTask = (index) => {
        const updatedList = showList.filter((_, i) => i !== index);
        setList(updatedList);
    }

    return (
        <>
            <div className="main">
                <h1 className="headerline">“Your goals, your tasks.”</h1>

                <div className="todo-main-container">
                    <h1 className="main-header">TO-DO-LIST</h1>

                    <form onSubmit={handleSubmitList}>
                        <input
                            className="input1"
                            type="text"
                            placeholder="Enter Your Daily Task"
                            onChange={handleList}
                            value={task}
                        />

                        <button
                            type="button"
                            onClick={addTasks}
                            className="addtaskbtn"
                        >
                            Add Task
                        </button>

                        <div className="task-list">Task List</div>

                        {
                            showList.length === 0 ? (
                                <div className="listpara">
                                    <p>Here's the Task List is Empty</p>
                                </div>
                            ) : (
                                <ol>
                                    {showList.map((x, i) => (
                                        <li key={i}>

                                            {/* EDIT INPUT */}
                                            {editIndex === i ? (
                                                <input
                                                    type="text"
                                                    value={editValue}
                                                    onChange={(e) => setEditValue(e.target.value)}
                                                />
                                            ) : (
                                                x
                                            )}

                                            <div>

                                                {/* SUBTASK */}
                                                <button
                                                    type="button"
                                                    onClick={() => navigate(`/subtask/${i}`)}
                                                    className="subtaskbtn"
                                                >
                                                    SubTask
                                                </button>

                                                {/* EDIT BUTTON  */}
                                                <button
                                                    type="button"
                                                    className="editbtn"
                                                    onClick={() => {
                                                        if (editIndex === i) {
                                                            // SAVE
                                                            const updatedList = [...showList];
                                                            updatedList[i] = editValue;
                                                            setList(updatedList);
                                                            setEditIndex(null);
                                                        } else {
                                                            // START EDIT
                                                            setEditIndex(i);
                                                            setEditValue(x);
                                                        }
                                                    }}
                                                >
                                                    <i className="fa fa-pencil"></i>
                                                </button>

                                                {/* DELETE */}
                                                <button
                                                    type="button"
                                                    className="deletebtn"
                                                    onClick={() => deleteTask(i)}
                                                >
                                                    <i className="fa fa-trash"></i>
                                                </button>

                                            </div>

                                        </li>
                                    ))}
                                </ol>
                            )
                        }
                    </form>
                </div>
            </div>
        </>
    )
}

export default BasicTodoList;