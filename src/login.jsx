import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Navigate } from "react-router-dom";

function Login({setLoggedIn}) {
   
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const Navigate = useNavigate();
    async function login (e){
        e.preventDefault();
        const user = {
            email,
            password
        }
        try{
            const res = await axios.post("https://fullstackpro1-backend-2.onrender.com/login", user);
            toast.success(res.data.message);
            setLoggedIn(true);
            Navigate ("/items");
        }
        catch(e){
            toast.error( e.response.data.message);
        }
    }


    return (
        
        
        <div className=" mx-auto  w-[350px]  my-10 h-[100vh] border-collapse  "> 

         <div
                className="cursor-pointer bg-blue-300 text-center py-4 rounded-t-lg font-bold text-xl text-white shadow "> Login </div>
        
          <div className="bg-blue-300 p-6 rounded-b-lg shadow transition-all duration-300 ">



            <form action="" className="flex flex-col   items-center space-y-4 h-[50vh]  p-4 bg-blue-300 rounded-2xl border border-white " onSubmit={login}>
                <label htmlFor="">Email</label>
                <input type="email" name="" id="" className="border-b-2 border-black hover:transform hover:scale-105" onChange={(e) => setEmail(e.target.value)} />
                <label htmlFor="">Password</label>
                <input type="password" name="" id="" className="border-b-2 border-black hover:transform hover:scale-105" onChange={(e) => setPassword(e.target.value)} />
                <button type="submit" className="bg-blue-500 text-white p-2 mt-4 hover:transform hover:scale-105">Login</button>
            </form>
            <p className="text-center"> Don't have an account? <Link to="/signup" className="text-blue-500 hover:underline">Sign up</Link></p>
        </div>
                 
                 </div>
    );
}
export default Login;
