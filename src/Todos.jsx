
import { useState } from 'react'
import './App.css'

function Todos() {

  const [initial, setInitial] = useState();
  const [data, setData] = useState([]);

  const [isEdit, setIsEdit] = useState(false);
  const [editIndex, setEditIndex] = useState(null);


  const getInput = (event) => {
    console.log(event.target.value);
    setInitial(event.target.value);
  }

  const editTask = (index) => {
    setInitial(data[index]);
    setIsEdit(true);
    setEditIndex(index);
  }


  const getData = () => {
    if (!initial) return;

    if (isEdit) {
      const updateData = data.map((item, index) =>
        index === editIndex ? initial : item
      );

      setData(updateData);
      setIsEdit(false);
      setEditIndex(null);

    } else {
      setData(prev => [...prev, initial]);

    }
    setInitial("");

  }

  const deleteTask = (indexVal) => {
    console.log(indexVal);
    let filterData = data.filter((curElem, id) => {
      return id != indexVal
    })
    setData(filterData)
  }


  return (
    <>
      <div className='container'>
        <div className='inputTask'>
          <h1>Todo App</h1>
          <div className='newContainer'>
            <input type='text' placeholder='Enter Your Task' value={initial} onChange={getInput} />
            <img id='addIcon' onClick={getData} src="src/assets/plus.png" />
          </div>
        </div>




        <div className='container2'>
          {data.map((curVal, index) => {
            return (
              <>
                <div className='taskData'>
                  <p>{curVal}</p>
                  <div className='editContainer'>
                    <img id='editIcon' onClick={() => editTask(index)} src="src/assets/pencil.png" />
                    <img id='deleteIcon' onClick={() => deleteTask(index)} src="src/assets/delete.png" />
                  </div>
                </div>
              </>
            )

          })}
        </div>
      </div>



    </>
  )
}

export default Todos
