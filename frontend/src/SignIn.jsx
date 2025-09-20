import NavBar from "./NavBar"
import {Link} from 'react-router-dom'
import { Lock } from 'lucide-react';
import { Mail } from 'lucide-react';
import { Eye } from 'lucide-react';



const SignIn = () => {
    return (

<div className="  flex  items-center flex-col justify-center  gap-4  ">
    <NavBar/>
            <form className="border rounded-2xl py-5 flex-col mt-40  w-[20%] ">
                <div className=" text-center">
                    <h2 className="font-bold text-2xl">Sign In</h2>
                    <p>Access your account</p>
                </div>
                <div className=" mt-2 px=4 flex items-center flex-col  gap-5">
                    <div className=" relative">
                        <p className="font-semibold">Email Address</p>
                        <input type="text" placeholder="sample@gmail.com" className="border  rounded-2xl px-11 py-1 w-[90%]" />
                        <Mail className="absolute top-7  left-3" />
                    </div>
                    <div className="relative">
                        <p className="font-semibold">Password</p>
                        <input type="password" placeholder="sample123" className="border  rounded-2xl py-1 px-11 w-[90%]" />
                       <Eye/>
                       <Lock className="absolute left-3  top-7" />
                    </div>
                    <div className="flex gap-3">
                        <input type="checkbox" name="" id="" />
                        <button className="">Remember me</button>
                        <p className="text-blue-600">Forget password?</p>
                    </div>
                    <Link className="text-white border rounded-2xl bg-blue-800 hover:bg-blue-400 px-2 py-2 w-[50%] cursor-pointer">Sign In</Link>
                    <div className="flex">
                        <p>Don't have an account? </p>
                        <p className="text-blue-700">create one here</p>
                    </div>

                </div>
            </form>
        </div>

    )
}
export default SignIn;