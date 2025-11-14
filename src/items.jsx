import React, { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

const Items = () => {
    const [items, setItems] = useState([])
    const [edititem, setEdititem] = useState(null)
    useEffect(() => {
        fetchData()
    }, [])
    const fetchData = async () => {
        try {
            const data = await axios.get("https://fullstackpro1-backend-2.onrender.com/items")
            setItems(data.data);
            
        }
        catch (e) {
            console.log(e);
            
        }
    }
    const handlesaveEdit = async () => {
        try {
            await axios.put(`https://fullstackpro1-backend-2.onrender.com/items/${edititem._id}`, edititem);
            fetchData();
              setEdititem(null);
              toast.success("Item updated successfully");
        }
        catch (e) {
            console.log('error updating item', e);
            toast.error("Error updating item");
        }
    }
    const handleDeleteItem= async(id)=>{
        try{
            await axios.delete(`https://fullstackpro1-backend-2.onrender.com/items/${id}`)
             fetchData();
                toast.success("Item deleted successfully");
            
        }
        catch(e){
            console.log("error deleting item:",e)
            toast.error("Error deleting item");
        }
    }


    return (
        <div className=' items-center flex flex-col pt-10 '>
            <h1 className='text-2xl font-bold'>Items</h1>
            {items.length == 0 ?
                <p>No items found</p>
                :
                <table className='m-4 border border-black w-[600px] '>
                    <thead className='bg-slate-400 border border-black'>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Edit</th>
                        <th>Delete</th>
                        


                    </thead>
                    
                    <tbody className='text-center   '>
                        {
                            

                            items.map((i) => {
                                return (
                                    <tr className='border border-black  ' >
                                        <td>{i.name}</td>
                                        <td>{i.description}</td>
                                        <td>{i.price}</td>
                                        <td><button onClick={() => setEdititem(i)} className='bg-green-500 text-white border border-black rounded-sm px-3'>Edit</button></td>
                                        <td><button onClick={()=> handleDeleteItem(i._id)} className='bg-red-500 text-white border border-black rounded-sm px-3'>Delete</button></td>
                                        
                                    </tr>
                                    
                                )
                            } )

                            
                            }
                            
                            


                    </tbody>
                
                      
                    
                </table>
                
            }
            {
                edititem && (
                    <div className=' items-center border border-black p-4 text-center'>
                        <h2 className='text-xl font-bold p-2'>Edit Item</h2>
                        <input type="text" placeholder='name' value={edititem.name} onChange={(e) => setEdititem({ ...edititem, name: e.target.value })} />
                        <input type="text" placeholder='description' value={edititem.description} onChange={(e) => setEdititem({ ...edititem, description: e.target.value })} />
                        <input type="number" placeholder='price' value={edititem.price} onChange={(e) => setEdititem({ ...edititem, price: e.target.value })} />
                        <button onClick={handlesaveEdit} className='bg-blue-500 text-white border border-black rounded-sm px-3'>Save</button>
                        <button onClick={()=>setEdititem(null)} className='bg-gray-500 text-white border border-black rounded-sm px-3'>Cancel</button>

            

                    </div>


                )

            }
            <div className='m-4'>
            <Link to="/additem" className='bg-blue-500 text-white border border-black rounded-sm px-3 p-2'>Add New Item</Link>
            </div>
            
            
        






        </div>
    )


}


export default Items