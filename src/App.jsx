import { useEffect, useState } from "react"
import "./App.css"
import axios from "axios"

function App(){

  // call API using code

  const [student, setStudent] = useState([])  
  const [id,setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState('')
  const BackendUrl = (import.meta.env.VITE_API_URL || "https://student-management-backend-ed84.onrender.com").replace(/\/$/, "")
  const studentsUrl = `${BackendUrl}/student`


    // -> at initially it has empty lsit after fatch data from API it will store in that list

  // const[Age, setAge] = useState(0)
  // setAge(24)  // function is used to set value of varaible

    // 'await' will wait untill data will come through API. bacuse of this line compiler will wiat for response.
    // 'async' will run that function seperately like parallel execution with exectution of main project
  async function fatchAllStudents() {
    const response = await axios.get(studentsUrl) // it will call API in backend
    const result = response.data  
    setStudent(result)
    
  }

    // useEffect(function,array)  ==> syntax of useEffect function
    useEffect(() => {
      fatchAllStudents()
    } , [])

  function saveId(event){ // take parameter from where it is called
          // console.log(event.target.value)
    setId(event.target.value)

  }
   function saveName(event){ // take parameter from where it is called
    // console.log(event.target.value)
    setName(event.target.value)

  }
   function saveCourse(event){ // take parameter from where it is called
    // console.log(event.target.value)
    setCourse(event.target.value)

  }

  async function submitForm(){
    if(isEdit){
      const response = await axios.put(`${studentsUrl}/${editId}`, {id:id , name:name , course:course} )  // it will convert data into JSON formate
      window.alert(response.data.detail)
    }
    else{
      const response = await axios.post(studentsUrl, {id:id , name:name , course:course} )  // it will convert data into JSON formate
      window.alert(response.data.detail)
    }
    fatchAllStudents()
  }

  function editData(s){
    setEditId(s.id)
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)
  }

  async function deleteData(id){
    const response = await axios.delete(`${studentsUrl}/${id}`)
    fatchAllStudents()
    window.alert(response.data.detail)
  }

  return (
    <div className='container'>
      <h1>Student Management System</h1>

      <form className="student-form">
        <input type="number" placeholder="ID" onChange={saveId} value={id}></input>
        <input type="text" placeholder="NAME" onChange={saveName} value={name}></input>
        <input type="text" placeholder="COURSE" onChange={saveCourse} value={course}></input>

        <button type="button" onClick={() => submitForm()}>{isEdit ? "UPDATE" : "Submit"}</button>

        <p></p>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>COURSE</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          { student.map( (s) => {
            return (
              //extra added :- "key={s.id}"
              <tr key={s.id}>    
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td><button type="button" className="edit-btn" onClick={() => editData(s)}>Edit</button></td>
                <td><button type="button" className="delete-btn" onClick={() => deleteData(s.id)}>Delete</button></td>
              </tr>
            )
          }) }
        </tbody>

      </table>

    </div>
  )
}



export default App