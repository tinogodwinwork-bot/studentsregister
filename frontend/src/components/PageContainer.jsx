function PageContainer({ title, children }) {

return (

<div style={{marginLeft:"220px", width:"100%"}}>

<div
style={{
padding:"40px",
minHeight:"100vh",
background:"linear-gradient(135deg,#e0f2fe,#f8fafc)"
}}
>

<h1
style={{
fontSize:"32px",
fontWeight:"bold",
marginBottom:"30px"
}}
>
{title}
</h1>

{children}

</div>

</div>

)

}

export default PageContainer