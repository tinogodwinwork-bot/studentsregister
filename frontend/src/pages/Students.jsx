import {useState,useEffect} from "react"
import axios from "axios"
import Sidebar from "../components/Sidebar"
import PageContainer from "../components/PageContainer"

function Students(){

const [students,setStudents]=useState([])
const [name,setName]=useState("")
const [email,setEmail]=useState("")

const loadStudents = async()=>{

const res = await axios.get(
"http://localhost:5001/api/students"
)

setStudents(res.data)

}

useEffect(()=>{
loadStudents()
},[])

const addStudent = async()=>{

await axios.post(
"http://localhost:5001/api/students/add",
{name,email}
)

loadStudents()

}

return(

<div style={{display:"flex"}}>

<Sidebar/>

<PageContainer title="Students">

<div style={{marginBottom:"20px"}}>

<input
placeholder="Name"
onChange={e=>setName(e.target.value)}
style={{padding:"8px",marginRight:"10px"}}
/>

<input
placeholder="Email"
onChange={e=>setEmail(e.target.value)}
style={{padding:"8px",marginRight:"10px"}}
/>

<button
onClick={addStudent}
style={{
background:"#2563eb",
color:"#fff",
padding:"8px 14px",
border:"none",
borderRadius:"6px"
}}
>
Add Student
</button>

</div>

{students.map(student=>(

<div
key={student._id}
style={{
background:"rgba(255,255,255,0.8)",
padding:"15px",
marginBottom:"10px",
borderRadius:"8px",
boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
}}
>

<h3>{student.name}</h3>
<p>{student.email}</p>

</div>

))}

</PageContainer>

</div>

)

}

export default Students