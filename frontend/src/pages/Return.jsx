import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import PageContainer from "../components/PageContainer";

function Return(){

const [issuedBooks,setIssuedBooks] = useState([]);

const fetchIssuedBooks = async () => {
  try{
    const res = await axios.get("http://localhost:5001/api/issue");
    setIssuedBooks(res.data);
  }catch(err){
    console.log(err);
  }
};

useEffect(()=>{
  fetchIssuedBooks();
},[]);


const returnBook = async(id)=>{
  try{

    await axios.patch(`http://localhost:5001/api/issue/return/${id}`);

    alert("Book returned successfully");

    fetchIssuedBooks();

  }catch(err){
    console.log(err);
    alert("Return failed");
  }
};

return(

<div style={{display:"flex"}}>

<Sidebar/>

<PageContainer title="Return Book">

{issuedBooks.length === 0 ? (
<p>No issued books found</p>
) : (

issuedBooks.map((issue)=>(
<div
key={issue._id}
style={{
background:"white",
padding:"15px",
marginBottom:"10px",
borderRadius:"8px"
}}
>

<h3>{issue.book}</h3>
<p>Student: {issue.student}</p>

<button
onClick={()=>returnBook(issue._id)}
style={{
background:"green",
color:"white",
padding:"6px 12px",
border:"none",
borderRadius:"5px"
}}
>
Return Book
</button>

</div>
))

)}

</PageContainer>

</div>

);

}

export default Return;