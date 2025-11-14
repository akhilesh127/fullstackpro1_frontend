import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const Additem = () => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    async function additem(e){
        e.preventDefault();
        const item={
            name,
            description,
            price
        }
        try{
       const res =await axios.post("https://fullstackpro1-backend-2.onrender.com/additem", item)
       console.log(res); 
       toast.success(res.data.message);
        setName("");
        setDescription("");
        setPrice("");
    }catch(e){
        console.log(e)
        toast.error(e.response.data.message);
        
    }}


  return (
    <div className="p-4 justify-center items-center flex flex-col ">
        <h1 className="text-2xl font-bold mb-4 text-center ">Add New Item</h1>
        <form action="" onSubmit={additem} className=" flex flex-col space-y-4 ">
            <input type="text" name="" id="" placeholder=" Name" value={name} onChange={(e) => setName(e.target.value)} className=" w-[300px]"/>
            <input type="text" name="" id="" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className=" w-[300px]"/>
            <input type="text" name="" id="" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} className=" w-[300px]"/>
            <button type="submit" className="bg-blue-500 w-[300px] text-white text-center">Add item</button>
        </form>
    </div>
  );
}
export default Additem;
