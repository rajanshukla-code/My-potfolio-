import React, { useState } from 'react';
import Lists from './Lists';
import { v4 as uuidv4 } from 'uuid';

const Todo = () => {
  const [text, setText] = useState('');
  const [todolist, setTodoList] = useState([]);

  // Add Todo
  const addItem = () => {
    if (!text.trim()) return;

    const newTodoItem = {
      id: uuidv4(),
      item: text,
      done: false,
    };

    setTodoList([...todolist, newTodoItem]);
    setText('');
  };

  // Toggle Complete
  const handleToggle = (itemId) => {
    const newTodoList = todolist.map((listItem) => {
      if (listItem.id === itemId) {
        return {
          ...listItem,
          done: !listItem.done,
        };
      }
      return listItem;
    });

    setTodoList(newTodoList);
  };

  // Delete Todo
  const handleDelete = (itemId) => {
    const updatedList = todolist.filter(
      (listItem) => listItem.id !== itemId
    );

    setTodoList(updatedList);
  };

  return (
    <div className='h-screen w-full pt-5 flex justify-center bg-[#24134a]'>
      <div>
        <h1 className='text-2xl pl-8 font-semibold text-white'>
          TO DO LIST
        </h1>

        <div className='border border-white px-2 mt-4 flex justify-between'>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className='outline-none text-white bg-transparent'
            type='text'
            placeholder='Add items to your list'
          />

          <span
            onClick={addItem}
            className='text-white text-3xl font-bold cursor-pointer'
          >
            +
          </span>
        </div>

        <Lists
          todolist={todolist}
          handleToggle={handleToggle}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default Todo;