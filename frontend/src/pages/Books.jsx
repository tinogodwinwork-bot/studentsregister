import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import PageContainer from "../components/PageContainer";

function Books(){

const [books,setBooks] = useState([]);
const [title,setTitle] = useState("");
const [author,setAuthor] = useState("");
const [category,setCategory] = useState("");
const [image,setImage] = useState("");

const [search,setSearch] = useState("");


/* Fetch Books */

const fetchBooks = async () => {
  try{
    const res = await axios.get("http://localhost:5001/api/books");
    setBooks(res.data);
  }catch(err){
    console.log(err);
  }
};

useEffect(()=>{
  fetchBooks();
},[]);


/* Add Book */

const addBook = async () => {

  if(!title || !author || !category){
    alert("Please fill all fields");
    return;
  }

  try{

    await axios.post("http://localhost:5001/api/books",{
      title,
      author,
      category,
      image
    });

    alert("Book Added");

    setTitle("");
    setAuthor("");
    setCategory("");
    setImage("");

    fetchBooks();

  }catch(err){
    console.log(err);
    alert("Error adding book");
  }
};


/* Delete Book */

const deleteBook = async(id)=>{
  try{
    await axios.delete(`http://localhost:5001/api/books/${id}`);
    fetchBooks();
  }catch(err){
    console.log(err);
  }
};


/* Search Filter */

const filteredBooks = books.filter((book)=>
  book.title.toLowerCase().includes(search.toLowerCase()) ||
  book.author.toLowerCase().includes(search.toLowerCase()) ||
  book.category.toLowerCase().includes(search.toLowerCase())
);


return(

<PageContainer>

<Sidebar/>

<div className="p-6">

<h2 className="text-2xl font-bold mb-4">Books Management</h2>


{/* Search */}

<input
type="text"
placeholder="Search books..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
className="border p-2 mb-4 w-full"
/>


{/* Add Book Form */}

<div className="grid grid-cols-4 gap-2 mb-6">

<input
placeholder="Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
className="border p-2"
/>

<input
placeholder="Author"
value={author}
onChange={(e)=>setAuthor(e.target.value)}
className="border p-2"
/>

<input
placeholder="Category"
value={category}
onChange={(e)=>setCategory(e.target.value)}
className="border p-2"
/>

<input
placeholder="Image URL"
value={image}
onChange={(e)=>setImage(e.target.value)}
className="border p-2"
/>

</div>

<button
onClick={addBook}
className="bg-blue-500 text-white px-4 py-2 rounded mb-6"
>
Add Book
</button>



{/* Books List */}

<div className="grid grid-cols-4 gap-4">

{filteredBooks.map((book)=>(
<div key={book._id} className="border p-4 rounded shadow">

<img
src={book.image || "https://via.placeholder.com/150"}
alt={book.title}
className="h-40 w-full object-cover mb-2"
/>

<h3 className="font-bold">{book.title}</h3>
<p>{book.author}</p>
<p className="text-sm text-gray-500">{book.category}</p>

<button
onClick={()=>deleteBook(book._id)}
className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
>
Delete
</button>

</div>
))}

</div>

</div>

</PageContainer>

);

}

export default Books;