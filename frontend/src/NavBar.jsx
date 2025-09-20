import {Link} from 'react-router-dom'
const NavBar=()=>
{
    return(
        <div className=" flex justify-around  w-full h-16 items-center border">
            <h2 className="font-bold text-1xl">Blogverse</h2>
            <Link to="/home" className="text-gray-600 cursor-pointer hover:bg-blue-500 px-5   py-1">home</Link>
            <div className="flex gap-5" >
                <Link to="/signin" className="font-semibold text-gray-700 cursor-pointer">signin</Link>
                <Link  to="/signup" className="font-semibold  bg-blue-400 px-2 py-1 cursor-pointer rounded-2xl hover:bg-blue-100">signup</Link>
            </div>
        </div>
    )
    
}
export default NavBar