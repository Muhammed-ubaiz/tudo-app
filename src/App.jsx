import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState()
const [data, setData]=useState([])
const [showModal,setShowModal]=useState(false)
const [index,setindex]=useState()
const [modalinput,setmodalinput]=useState()
const Add = () => {
  if(count.length<=0){
    return
  }
setData([...data,count])
setCount("")
}

const Delete = (index) => {
  const newdata=[...data]
  newdata.splice(index,1)
  setData(newdata)
} 

  

const Edit = (index) => {
  setindex(index)
  setShowModal(true)
  
}
const Save = ()=>{
  let newdata=[...data]
  newdata[index]=modalinput;
  setData(newdata)
  setShowModal(false)
}

 return (
    <>
    <div className="flex justify-center items-center w-full h-[100vh] bg-[#94B4C1]">
      <div className="w-[40%] h-auto bg-white border-r-gray-700 rounded-lg flex flex-col space-y-15 shadow-lg">
      <h1 className="text-5xl text-black text-center font-bold pt-5">TUDO</h1>
      <div className='flex flex-col justify-center items-center  gap-8'>
        <input value={count} type="text" onChange={(e)=>setCount(e.target.value)} placeholder="Add a task" className="w-[80%] h-14 shadow-lg bg-[#F1EFEC] text-black text-xl pl-5 rounded-lg border-b-gray-950" />
        <div className='w-24'>
        <button className="w-20 h-14 bg-[#F1EFEC] text-xl cursor-pointer rounded-lg shadow-lg hover:bg-[#94B4C1] font-bold" onClick={Add}>Add</button>
        </div>
        </div>
        {data.map((task,index)=>(
        <div key={index} className='flex flex-row justify-content-center items-center ]  h-25 rounded-lg'>
            <li className='text-xl text-black pl-20 '>{task}</li>
            <div className='space-x-12 pl-[36%]'>
            <button className="w-20 h-12 bg-[#F1EFEC] hover:bg-[#94B4C1] font-bold text-xl cursor-pointer rounded-lg shadow-lg "onClick={() => Edit(index)}>Edit</button>
            <button className="w-20 h-12 bg-[#F1EFEC] hover:bg-[#94B4C1] font-bold text-xl cursor-pointer rounded-lg shadow-lg" onClick={()=>Delete(index)}>Delete</button>
            </div>
        </div>
        ))}
      </div>
    </div>
    {/* Modal */}
    {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg w-[300px] shadow-lg flex flex-col gap-4">
            <h2 className="text-xl font-bold text-center">Edit Task</h2>
            <input
              type="text"
              onChange={(e)=>{setmodalinput(e.target.value)}}
              className="border border-gray-300 p-2 rounded"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
              onClick={Save}
                className="bg-green-400 px-4 py-2 rounded hover:bg-green-500"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
