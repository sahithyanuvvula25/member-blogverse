const NavBar=()=>
{
    return(
        <div className=" flex justify-around  h-16 items-center border">
            <h2 className="font-bold text-1xl">Blogverse</h2>
            <button className="text-gray-600 cursor-pointer hover:bg-blue-500 px-5   py-1">home</button>
            <div className="flex gap-5" >
                <button className="font-semibold text-gray-700 cursor-pointer">signin</button>
                <button className="font-semibold  bg-blue-400 px-2 py-1 cursor-pointer rounded-2xl hover:bg-blue-100">signup</button>
            </div>
        </div>
    )
    
}
export default NavBar