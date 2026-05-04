import { useState } from "react";

export default function DirectMessage() {
  const [task, settask] = useState("");
  const [todo, settodo] = useState([]);

  const getinputvalue = (e) => {
    settask(e.target.value);
  };

  const addInTodo = () => {
    if (task === "") {
      return;
    }

    settodo([...todo, { text: task, subtasks: [] }]);
    settask("");
  };

  const deleteTask = (deleteindex) => {
    const updatedTodo = todo.filter(
      (item, index) => index !== deleteindex
    );

    settodo(updatedTodo);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-900 flex justify-center items-center px-4">
        <div className="w-full max-w-xl bg-gray-800 rounded-2xl shadow-2xl p-8 flex flex-col gap-6">
          
          <h1 className="text-3xl font-bold text-white text-center">
            My To Do List
          </h1>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Please enter your task"
              className="flex-1 px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 outline-none border border-gray-600 focus:border-blue-500"
              onChange={getinputvalue}
              value={task}
            />

            <button
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg transition"
              onClick={addInTodo}
            >
              Add Task
            </button>
          </div>

          <div className="text-gray-300 text-lg font-medium">
            These are your tasks:
          </div>

          <ul className="space-y-3">
            {todo.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gray-700 px-4 py-3 rounded-xl shadow-md"
              >
                <span className="text-white font-medium">
                  {item.text}
                </span>

                <button
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>

            <button  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition"> Subtask</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}