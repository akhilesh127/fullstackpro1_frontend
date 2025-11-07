import React from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
function Nav({loggedIn, setLoggedIn}){
    function handleLogout(){
        setLoggedIn(false);
        toast.success("Logged out successfully");
        
    }
    
    return(
        <div>
            <nav className="bg-gray-800 p-4 text-white">
                <ul className="flex space-x-4 justify-end">
                    {
                        loggedIn ? (
                            <>
                            <li><Link to="/items"> All Items</Link></li>
                            <li><Link to="/additem">Add Item</Link></li>
                            <li><button onClick={handleLogout}>Logout</button></li>
                            </>
                        ): 
                        (
                            <>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/signup">Signup</Link></li>
                            </>
                        )
                    }
                    
                </ul>
            </nav>

        </div>
    )

}
export default Nav;