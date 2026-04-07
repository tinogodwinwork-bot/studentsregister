import { useState } from "react"
import axios from "axios"
import Sidebar from "../components/Sidebar"
import PageContainer from "../components/PageContainer";

function StudentProfile(){

const [name,setName] = useState("")
const [records,setRecords] = useState([])

const searchStudent = async ()=>{

const res = await axios.get(
`http://localhost:5001/api/issue/student/${name}`
)

setRecords(res.data)

}

return (

<div style={{display:"flex"}}>

<Sidebar/>

<PageContainer title="Student Profile">

<input
placeholder="Enter Student Name"
onChange={(e)=>setName(e.target.value)}
style={{padding:"8px",marginRight:"10px"}}
/>

<button
onClick={searchStudent}
style={{
background:"#2563eb",
color:"#fff",
padding:"8px 14px",
border:"none",
borderRadius:"4px"
}}
>
Search
</button>

<div style={{marginTop:"20px"}}>

{records.map(record => (

<div
key={record._id}
style={{
background:"rgba(255,255,255,0.8)",
padding:"20px",
marginBottom:"15px",
borderRadius:"10px",
boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
}}
>

<h3>{record.book}</h3>

<p>
Issue Date: {new Date(record.issueDate).toLocaleDateString()}
</p>

<p>
Due Date: {new Date(record.dueDate).toLocaleDateString()}
</p>

<p style={{color:"red",fontWeight:"bold"}}>
Fine: ₹{record.fine}
</p>

<p>
Status: {record.returned ? "Returned" : "Borrowed"}
</p>

</div>

))}

</div>

</PageContainer>

</div>

)

}

export default StudentProfile