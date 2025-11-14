import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function Signup() {
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [number, setNumber] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
     async function signup (e){
        e.preventDefault();
        const user = {
            name,
            email,
            number,
            password
        };
        try{
            const res= await axios.post("https://fullstackpro1-backend-2.onrender.com/signup", user)
            toast.success(res.data.message);
            navigate("/login");

        }
        catch(e){
            toast.error(e.response.data.message);
        }
        
        
       
    }

    return (
        <div className="  mx-auto  w-[400px] my-10 ">
        
            <div
             className="cursor-pointer bg-blue-300 text-center py-4 rounded-t-lg font-bold text-xl text-white shadow"> Signup </div>
                
         


            <form action="" className="flex flex-col items-center space-y-4 h-[70vh] p-4 rounded-2xl border border-white bg-blue-300" onSubmit={signup}>
                <label htmlFor="">Name</label>
                <input type="text"  name="name"id="" className="border-b-2 border-black hover:transform hover:scale-105" onChange={(e) => setName(e.target.value)} />
                <label htmlFor="">Email</label>
                <input type="email" name="email" id="" className="border-b-2 border-black hover:transform hover:scale-105" onChange={(e) => setEmail(e.target.value)} />
                <label htmlFor="">Mobile number</label>
                <input type="number" name="number" id="" className="border-b-2 border-black hover:transform hover:scale-105" onChange={(e) => setNumber(e.target.value)} />
                <label htmlFor="">Password</label>
                <input type="password" name="password" id="" className="border-b-2 border-black hover:transform hover:scale-105" onChange={(e) => setPassword(e.target.value)} />
                <button type="submit" className="bg-blue-500 text-white p-2 mt-4 hover:bg-blue-700 hover:scale-105 ">Sign Up</button>
                 <p className="text-center"> Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login</Link></p>


            </form>
           

        </div>

              
    

);

}
export default Signup;
