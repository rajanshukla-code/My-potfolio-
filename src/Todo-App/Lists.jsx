import React from 'react';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Lists = ({ todolist, handleToggle, handleDelete }) => {
  return (
    <div className='mt-5 text-white capitalize'>
      {todolist.map((list) => (
        <li key={list.id} className='list-none'>
          <div className='flex justify-between items-center p-2 m-3 border rounded-md'>

            <span
              className={
                list.done
                  ? 'line-through text-gray-400'
                  : ''
              }
            >
              {list.item}
            </span>

            <div className='flex gap-2'>
              <CheckCircleIcon
                className='cursor-pointer text-green-500'
                onClick={() => handleToggle(list.id)}
              />

              <DeleteForeverIcon
                className='cursor-pointer text-red-500'
                onClick={() => handleDelete(list.id)}
              />
            </div>

          </div>
        </li>
      ))}
    </div>
  );
};

export default Lists;