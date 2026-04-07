import { useState } from "react"
import axios from "axios"
import Sidebar from "../components/Sidebar"
import PageContainer from "../components/PageContainer"

function Issue(){

const [student,setStudent] = useState("")
const [book,setBook] = useState("")

const issueBook = async () => {

try{

await axios.post("http://localhost:5001/api/issue/issue",{
student: student,
book: book
})

alert("Book Issued Successfully")

setStudent("")
setBook("")

}catch(err){

console.log(err)
alert("Error issuing book")

}

}

return(

<div style={{display:"flex"}}>

<Sidebar/>

<PageContainer title="Issue Book">

<div
style={{
background:"rgba(255,255,255,0.8)",
padding:"25px",
borderRadius:"10px",
width:"400px",
boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
}}
>

<input
value={student}
placeholder="Student Name"
onChange={(e)=>setStudent(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"10px"}}
/>

<input
value={book}
placeholder="Book Name"
onChange={(e)=>setBook(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"15px"}}
/>

<button
onClick={issueBook}
style={{
width:"100%",
background:"#2563eb",
color:"#fff",
padding:"10px",
border:"none",
borderRadius:"6px"
}}
>
Issue Book
</button>

</div>

</PageContainer>

</div>

)

}

export default Issue