const SignUp=()=>
{
return(
    <div className="flex  items-center flex-col gap-5 mt-5">
<h1 className="font-bold text-2xl text-blue-700">
    Join Blogverse
</h1>
<p className="font-semibold">Create your account and  <br></br>  start your blogging journey today</p>
<form className="flex flex-col  border border-gray- rounded-2xl w-1/3 ">
    <div className=" px-5 py-3 ">
        <p className="text-md font-semibold text-gray-700 ">Full Name</p>
        <input type="text"  placeholder="enter your full name" className="border-1 border-gray-500 w-[90%]  py-2 px-2 rounded-2xl focus:outline-none focus:border-pink-900" />
    </div>
    <div className=" px-5 py-3 ">
        <p className="text-md font-semibold text-gray-700 ">Email</p>
        <input type="text"  placeholder="enter your Email" className="border-1 border-gray-500  py-2 px-2 w-[90%] rounded-2xl focus:outline-none focus:border-pink-900" />
    </div>
    <div className=" px-5 py-3 ">
        <p className="text-md font-semibold text-gray-700 ">Password</p>
        <input type="password"  placeholder="enter your password" className="border-1 border-gray-500  py-2 px-2  w-[90%] rounded-2xl focus:outline-none focus:border-pink-900" />
    </div>
    <div className=" px-5 py-3 ">
        <p className="text-md font-semibold text-gray-700 ">confirm password</p>
        <input type="password"  placeholder="confirm your password" className="border-1 border-gray-500  py-2 px-2  w-[90%] rounded-2xl focus:outline-none focus:border-pink-900" />
    </div>
    <div className="flex gap-1 border py-2 border-blue-600 items-center ">
        <input type="checkbox"  name="" id="" />
        <p>I agree to the terms of service and privacy policy</p>
    </div>
    <button className="bg-purple-700 border-15   text-white font-semibold  ga">Create account</button>
    <div className="border-[0.5px] border-gray-400">
        <p className=" text-gray-700 font-semibold">
            Already have an account?
        </p>
        <span className="text-fuchsia-700">sign in here</span>


    </div>
    <button className="font-semibold text-gray-700 hover:bg-grey-200 w-[90%] rounded-1 cursor-pointer">back to home</button>
</form>
    </div>
)
}
export default SignUp