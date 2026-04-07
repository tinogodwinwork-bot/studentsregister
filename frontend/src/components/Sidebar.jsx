import { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar({ overdueCount }) {

const linkStyle = {
color:"#fff",
textDecoration:"none",
padding:"10px 14px",
borderRadius:"8px",
display:"flex",
alignItems:"center",
gap:"10px",
transition:"all 0.25s ease"
};

const [open,setOpen] = useState(true);

return(

<div
style={{
width: open ? "220px" : "70px",
background:"#1e293b",
color:"#fff",
height:"100vh",
padding:"20px",
transition:"0.3s",
position:"fixed",
left:"0",
top:"0"
}}
>

<button
onClick={()=>setOpen(!open)}
style={{
background:"none",
border:"none",
color:"#fff",
marginBottom:"30px",
cursor:"pointer",
fontSize:"20px"
}}
>
☰
</button>

<nav style={{display:"flex",flexDirection:"column",gap:"18px"}}>

<NavLink
to="/dashboard"
style={({isActive})=>({
...linkStyle,
background: isActive ? "#334155" : "transparent",
boxShadow: isActive ? "0 0 10px rgba(0,0,0,0.3)" : "none"
})}
onMouseEnter={(e)=>e.target.style.background="#334155"}
onMouseLeave={(e)=>e.target.style.background="transparent"}
>
📊 {open && "Dashboard"}
</NavLink>


{overdueCount > 0 && (
<span
style={{
background:"red",
color:"#fff",
padding:"2px 6px",
borderRadius:"10px",
marginLeft:"8px",
fontSize:"12px"
}}
>
{overdueCount}
</span>
)}



<NavLink
to="/books"
style={({isActive})=>({
...linkStyle,
background: isActive ? "#334155" : "transparent"
})}
onMouseEnter={(e)=>{
e.target.style.background="#334155"
e.target.style.transform="translateX(4px)"
}}
onMouseLeave={(e)=>{
e.target.style.background="transparent"
e.target.style.transform="translateX(0)"
}}
>
📚 {open && "Books"}
</NavLink>

<NavLink
to="/issue"
style={({isActive})=>({
...linkStyle,
background: isActive ? "#334155" : "transparent"
})}
onMouseEnter={(e)=>{
e.target.style.background="#334155"
e.target.style.transform="translateX(4px)"
}}
onMouseLeave={(e)=>{
e.target.style.background="transparent"
e.target.style.transform="translateX(0)"
}}
>
📤 {open && "Issue Book"}
</NavLink>

<NavLink
to="/return"
style={({isActive})=>({
...linkStyle,
background: isActive ? "#334155" : "transparent"
})}
onMouseEnter={(e)=>{
e.target.style.background="#334155"
e.target.style.transform="translateX(4px)"
}}
onMouseLeave={(e)=>{
e.target.style.background="transparent"
e.target.style.transform="translateX(0)"
}}
>
📥 {open && "Return Book"}
</NavLink>

<NavLink
to="/students"
style={({isActive})=>({
...linkStyle,
background: isActive ? "#334155" : "transparent"
})}
onMouseEnter={(e)=>{
e.target.style.background="#334155"
e.target.style.transform="translateX(4px)"
}}
onMouseLeave={(e)=>{
e.target.style.background="transparent"
e.target.style.transform="translateX(0)"
}}
>
🎓 {open && "Students"}
</NavLink>

<NavLink
to="/student-profile"
style={({isActive})=>({
...linkStyle,
background: isActive ? "#334155" : "transparent"
})}
onMouseEnter={(e)=>{
e.target.style.background="#334155"
e.target.style.transform="translateX(4px)"
}}
onMouseLeave={(e)=>{
e.target.style.background="transparent"
e.target.style.transform="translateX(0)"
}}
>
👤 {open && "Profiles"}
</NavLink>

</nav>

</div>

)

}

export default Sidebar