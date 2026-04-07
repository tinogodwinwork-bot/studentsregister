import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CountUp from "react-countup"
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
PieChart,
Pie,
Cell
} from "recharts";

function Dashboard(){
const [activities,setActivities] = useState([])

const navigate = useNavigate();
const [sidebarOpen,setSidebarOpen] = useState(false)
const [analytics,setAnalytics] = useState([])
const [dark,setDark] = useState(false)

const [stats,setStats] = useState({
totalBooks:0,
issuedBooks:0,
returnedBooks:0
})

const [penalty,setPenalty] = useState({
overdueCount:0,
totalFine:0
})

const [books,setBooks] = useState([])

useEffect(()=>{

const isAdmin = localStorage.getItem("admin");

if(!isAdmin){
navigate("/admin-login");
return;
}

const loadData = async()=>{

const statsRes = await axios.get(
"http://localhost:5001/api/books/stats"
)

const booksRes = await axios.get(
"http://localhost:5001/api/books"
)

const penaltyRes = await axios.get(
"http://localhost:5001/api/issue/overdue"
)

const analyticsRes = await axios.get(
"http://localhost:5001/api/issue/analytics/monthly"
)

const activityRes = await axios.get(
"http://localhost:5001/api/issue/activity/recent"
)

setStats(statsRes.data)
setBooks(booksRes.data)
setPenalty(penaltyRes.data)
setAnalytics(analyticsRes.data)
setActivities(activityRes.data)

}

loadData()

},[])

const barData = [
{name:"Books",value:stats.totalBooks},
{name:"Issued",value:stats.issuedBooks},
{name:"Returned",value:stats.returnedBooks}
]

const categoryData = []
const categories = {}

books.forEach(book=>{
if(!categories[book.category]){
categories[book.category]=0
}
categories[book.category]++
})

for(const key in categories){
categoryData.push({
name:key,
value:categories[key]
})
}

const colors = ["#3b82f6","#10b981","#f59e0b","#ef4444"]

return(

<div className="flex">

<Sidebar overdueCount={penalty.overdueCount} />

<div style={{marginLeft:"220px", width:"calc(100% - 220px)"}}>

<Navbar toggleSidebar={()=>setSidebarOpen(!sidebarOpen)}/>

<div
style={{
padding:"40px",
minHeight:"100vh",
background: dark
? "linear-gradient(135deg,#020617,#1e293b)"
: "linear-gradient(135deg,#e0f2fe,#f8fafc)",
color: dark ? "white" : "black",
transition:"0.3s"
}}
>

<div
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
marginBottom:"30px"
}}
>

<h1
style={{
fontSize:"32px",
fontWeight:"bold",
color: dark ? "#fff" : "#1e293b"
}}
>
Library Analytics
</h1>

<button
onClick={()=>setDark(!dark)}
style={{
padding:"8px 16px",
borderRadius:"6px",
border:"none",
cursor:"pointer",
background: dark ? "#f1f5f9" : "#020617",
color: dark ? "#020617" : "#fff",
fontWeight:"600"
}}
>
{dark ? "☀ " : "🌙 "}
</button>

</div>

{/* Stat Cards */}

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

<div
className="p-6 rounded-xl shadow-lg backdrop-blur-md border border-white/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
style={{
background: dark ? "#1e293b" : "rgba(255,255,255,0.7)",
color: dark ? "white" : "black"
}}
>
<h3 style={{color: dark ? "#cbd5f5" : "#64748b"}} className="text-sm">
Total Books
</h3>
<p className="text-4xl font-bold text-blue-600 mt-2">
<CountUp end={stats.totalBooks} duration={1.5}/>
</p>
</div>

<div
className="p-6 rounded-xl shadow-lg backdrop-blur-md border border-white/40"
style={{
background: dark ? "#1e293b" : "rgba(255,255,255,0.7)",
color: dark ? "white" : "black"
}}
>
<h3 style={{color: dark ? "#cbd5f5" : "#64748b"}} className="text-sm">
Issued Books
</h3>
<p className="text-4xl font-bold text-green-600 mt-2">
<CountUp end={stats.issuedBooks} duration={1.5}/>
</p>
</div>

<div
className="p-6 rounded-xl shadow-lg backdrop-blur-md border border-white/40"
style={{
background: dark ? "#1e293b" : "rgba(255,255,255,0.7)",
color: dark ? "white" : "black"
}}
>
<h3
className="text-sm"
style={{ color: dark ? "#cbd5f5" : "#64748b" }}
>Returned Books</h3>
<p className="text-4xl font-bold text-orange-500 mt-2">
<CountUp end={stats.returnedBooks} duration={1.5}/>
</p>
</div>

</div>

{/* Overdue Section */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

<div className="bg-red-500 text-white p-6 rounded-lg shadow">
<h3 className="text-lg">Overdue Books</h3>
<p className="text-3xl font-bold">
<CountUp end={penalty.overdueCount} duration={1.5}/>
</p>
</div>

<div className="bg-yellow-500 text-white p-6 rounded-lg shadow">
<h3 className="text-lg">Total Pending Fines</h3>
<p className="text-3xl font-bold">
₹<CountUp end={penalty.totalFine} duration={1.5}/>
</p>
</div>

</div>

{/* Monthly Activity */}

<div
className="p-6 rounded-xl shadow"
style={{
background: dark ? "#1e293b" : "#ffffff",
color: dark ? "white" : "black"
}}
>

<h2
className="text-xl font-semibold mb-4"
style={{color: dark ? "white" : "#1e293b"}}
>
Monthly Library Activity
</h2>

<ResponsiveContainer width="100%" height={300}>
<BarChart data={analytics}>
<XAxis dataKey="month"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="issues" fill="#3b82f6"/>
<Bar dataKey="fine" fill="#ef4444"/>
</BarChart>
</ResponsiveContainer>

</div>

{/* Charts */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">

<div
className="p-6 rounded-xl shadow"
style={{
background: dark ? "#1e293b" : "#ffffff",
color: dark ? "white" : "black"
}}
>

<h2
className="text-xl font-semibold mb-4"
style={{color: dark ? "white" : "#1e293b"}}
>
Library Statistics
</h2>

<ResponsiveContainer width="100%" height={300}>
<BarChart data={barData}>
<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="value" fill="#3b82f6"/>
</BarChart>
</ResponsiveContainer>

</div>

<div
className="p-6 rounded-xl shadow"
style={{
background: dark ? "#1e293b" : "#ffffff",
color: dark ? "white" : "black"
}}
>

<h2
className="text-xl font-semibold mb-4"
style={{color: dark ? "white" : "#1e293b"}}
>
Books by Category
</h2>

<ResponsiveContainer width="100%" height={300}>
<PieChart>
<Pie
data={categoryData}
dataKey="value"
nameKey="name"
outerRadius={100}
label
>
{categoryData.map((entry,index)=>(
<Cell key={index} fill={colors[index % colors.length]}/>
))}
</Pie>
</PieChart>
</ResponsiveContainer>

</div>

{/* Recent Activity */}

<div
className="p-6 rounded-xl shadow"
style={{
background: dark ? "#1e293b" : "#ffffff",
color: dark ? "white" : "black"
}}
>

<h2
className="text-xl font-semibold mb-4"
style={{color: dark ? "white" : "#1e293b"}}
>
Recent Activity
</h2>

<ul className="space-y-2">

{activities.map((a,index)=>(
<li
key={index}
className="border-b pb-2"
style={{ color: dark ? "#e2e8f0" : "#1e293b" }}
>

<span className="font-semibold">{a.student}</span>
{" "}
{a.returned ? "returned" : "borrowed"}
{" "}
<span className="font-semibold">{a.book}</span>

</li>
))}

</ul>

</div>

</div>

</div>

</div>

</div>

)

}

export default Dashboard