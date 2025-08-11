import React from 'react'
import { useState } from "react";
import "./kanban.css"

const KanbanBoard = () => {
  const [columns, setColumns] = useState({
    todo: {
      name: "To-Do",
      items: [
        { id: 1, content: "Market research" },
        { id: 2, content: "Write Projects" },
      ]
    },
    inProgess: {
      name: "In Progess",
      items: [
        { id: 3, content: "Design UI mockups" },
      ]
    },
    done: {
      name: "Done",
      items: [
        { id: 4, content: "Set Up respository" },
      ]
    },
  })

  const [newTask, setNewTask] = useState("");
  const [activeColumn, setActiveColumn] = useState("todo");
  const [draggedItem, setDraggeItem] = useState(null);

  function addNewTask() {
    if (newTask.trim() === "") {
      return;
    }
    let updatedColumn = {...columns };
    console.log(updatedColumn)
    updatedColumn[activeColumn].items.push({
      id: Date.now().toString(),
      content: newTask,
    });
    setColumns(updatedColumn);
    setNewTask("");
  }

  function removeTask(columnId, taskId) {
    let updatedColumn = { ...columns };
    updatedColumn[columnId].items = updatedColumn[columnId].items.filter((work) => work.id !== taskId);

    setColumns(updatedColumn);
  }

  function hanldeDragStart(columnId, item) {
    setDraggeItem({columnId, item});

  }
  function hanldeDragOver(e) {
    e.preventDefault();
  }

  function hanldeDrop(e, columnId) {
    //as the html elelment default behavior is not drag and drop we are previnting it
    e.preventDefault();

    //if there is no dragged item we will return
    if (!draggedItem) return;

    const { columnId: sourceColumnId, item } = draggedItem;

    //if we are dropping the task in same column then it will get duplicated so avoid these 
    if (sourceColumnId === columnId) return;
    let updatedColumn={...columns};
    //dragging and droping is nothing more then deleting from one column and adding to another column
    //first removing the task from its source column
    updatedColumn[sourceColumnId].items = updatedColumn[sourceColumnId].items.filter((i) =>  i.id !== item.id);
    console.log(updatedColumn)
    //adding the task to destination column
    console.log(item)
   let it= updatedColumn[columnId].items.push(item);
    setColumns(updatedColumn);
    setDraggeItem(null);
  }
  return (
    <>
      <div className="container">
        <div className="heading">
          <h1>React KanBan Board</h1>
        </div>
        <div className="input">
          <input type="text"
            placeholder='Add a new task...'
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addNewTask()}

          />
          <select value={activeColumn}
            onChange={(e) => setActiveColumn(e.target.value)}
          >

            {
              Object.keys(columns).map((columnId) => {
                return <option value={columnId} key={columnId}>{columns[columnId].name}</option>
              })
            }

          </select>
          <button onClick={addNewTask}>Add</button>
        </div>
        <div className="task-containers">

          {/* {
            Object.keys(columns).map((columnId) => {
             return <div key={columnId} className="inner-container todo"
            
              onDragOver={(e)=>hanldeDragOver(e,columnId)}
              onDrop={(e)=>hanldeDrop(e,columnId)}
              >
                <h2>{columns[columnId].name} <span>{columns[columnId].items.length}</span></h2>
               {
                columns[columnId].items.length===0?(<div>Drop item here</div>):( columns[columnId].items.map((item)=>{
                  return <p className='task' key={item.id}  draggable   onDragStart={(e)=>hanldeDragStart(columnId,item)}>{item.content} <button onClick={()=>removeTask(columnId,item.id)}>x</button></p>
                }))
               }
              </div>
            })
          } */}
          {
  Object.keys(columns).map((columnId) => {
    return (
      <div 
        key={columnId} 
        className={`inner-container ${columnId}`} 
        onDragOver={(e) => hanldeDragOver(e)}
        onDrop={(e) => hanldeDrop(e, columnId)}
      >
        <h2>{columns[columnId].name} <span>{columns[columnId].items.length}</span></h2>
        <div className="tasks-wrapper">
          {columns[columnId].items.length === 0 ? (
            <div className="drop-zone">Drop item here</div>
          ) : (
            columns[columnId].items.map((item) => (
              <p 
                className='task' 
                key={item.id}  
                draggable
                onDragStart={() => hanldeDragStart(columnId, item)}
              >
                {item.content} 
                <button onClick={() => removeTask(columnId, item.id)}>x</button>
              </p>
            ))
          )}
        </div>
      </div>
    )
  })
}
        </div>
      </div>

    </>
  )
}

export default KanbanBoard