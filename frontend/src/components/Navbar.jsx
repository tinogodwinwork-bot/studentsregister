import { useState } from "react";

function Navbar({toggleSidebar}){

return(

<div className="bg-white shadow p-4 flex items-center">

<button
onClick={toggleSidebar}
className="md:hidden text-xl mr-4"
>
☰
</button>

<h1 className="text-xl font-bold">
Library Dashboard
</h1>

</div>

)

}

export default Navbar