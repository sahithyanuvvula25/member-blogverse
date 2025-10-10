import { UserRound } from 'lucide-react';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react';
import { UserPen } from 'lucide-react';
import { EyeOff } from 'lucide-react';
import { useState } from 'react'
import { Eye } from 'lucide-react';

import NavBar from "./NavBar"
const SignUp = () => {
    const [load,Setload]=useState(false)
    const [ismodalopen,Setismodalopen]=useState(false)
    const [formdata, Setformdata] = useState({ fullname: "", email: "", password: "", confirmpassword: "" })
    const [showpassword, Setshowpassword] = useState(false);
    const [confirmshowpassword, Setconfirmshowpassword] = useState(false);
    const handlepassword = () => {
        Setshowpassword(showpassword => (!showpassword))
    }
    const handleconfirmpassword = () => {
        Setconfirmshowpassword(confirmshowpassword => (!confirmshowpassword))
    }
    const handlechange = (event) => {
         Seterror("")
        Setsuccess("")
        Setformdata((formdata) => (
            {

                ...formdata,
                [event.target.name]: event.target.value
            }

        ))
          Seterrors((errors) => (
            {

                ...errors,
                [event.target.name]: ""
            }

        )

        )
    }
    const [errors, Seterrors] = useState(
        {
            fullname: "", email: "", password: "", confirmpassword: ""
        }
    )
    const [error, Seterror] = useState("")
    const [success, Setsuccess] = useState("")
    const handlesubmit = (event) => {
        Setload(true)
       let newerrors={}
       if(!formdata.fullname)
       {
        newerrors.fullname="please enter your fullname"
       }
       if(!formdata.email)
       {
        newerrors.email="please enter your email"
       }
       if(!formdata.password)
       {
        newerrors.password="please enter your password"
       }
       if(!formdata.confirmpassword)
       {
        newerrors.confirmpassword="please enter your confirm password"
       }
       else if(formdata.password !== formdata.confirmpassword)
       {
        newerrors.confirmpassword="password does not match"
       }
       if(Object.keys(newerrors).length>0)
       {
        Seterrors(newerrors)
        Setload(false)
       }
       else{
        //settimeout(function,time)
       setTimeout(()=> {
        Setsuccess("your account is created successfully")
        Setformdata(({ fullname: "", email: "", password: "", confirmpassword: "" }))
        Setismodalopen (true)
        Setload(false)
     },5000)
       }
        event.preventDefault()
        // if (!formdata.fullname || !formdata.email || !formdata.password || !formdata.confirmpassword) {
        //     Seterror("please fill all the fields")
        // }
        // else if (formdata.password !== formdata.confirmpassword) {
        //     Seterror("your password does not match")
        // }
        // else {
        //     Setsuccess("your account is created succesfully")
        //     Seterror("")
        //     Setformdata({ fullname: "", email: "", password: "", confirmpassword: "" })
        // }
    }

    return (
        <div className="flex  items-center flex-col gap-5 mt-5">
            <NavBar />
            <h1 className="font-bold text-2xl text-blue-700">
                Join Blogverse
            </h1>
            <p className="font-semibold">Create your account and  <br></br>  start your blogging journey today</p>
            <form onSubmit={handlesubmit} className="flex flex-col  border border-gray- rounded-2xl w-1/3 ">
                <div className="  px-5 py-3 relative">
                    <p className="text-md font-semibold text-gray-700 ">Full Name</p>
                    <input onChange={handlechange} value={formdata.fullname} type="text" name="fullname" placeholder="enter your full name" className="border-1 border-gray-500 w-[90%]  py-2 px-8 rounded-2xl focus:outline-none focus:border-pink-900" />
                    {errors.fullname && <p className="text-red-600">{errors.fullname}</p>}
                    <UserPen className="absolute top-11 left-6" />
                </div>
                <div className=" px-5 py-3 relative  ">
                    <p className="text-md font-semibold text-gray-700 ">Email</p>
                    <input value={formdata.email} onChange={handlechange} type="email" name="email" placeholder="enter your Email" className="border-1 border-gray-500  py-2 px-10 w-[90%] rounded-2xl focus:outline-none focus:border-pink-900" />
                    {errors.email && <p  className="text-red-600">{errors.email}</p>}
                    <Mail className="absolute top-11 left-7" />
                </div>
                <div className=" px-5 py-3 relative ">
                    <p className="text-md font-semibold text-gray-700 ">Password</p>
                    <input value={formdata.password} onChange={handlechange} type={showpassword ? "text" : "password"} name="password" placeholder="enter your password" className="border-1 border-gray-500  py-2 px-10  w-[90%] rounded-2xl focus:outline-none focus:border-pink-900" />
                    {errors.password && <p className="text-red-600">{errors.password}</p>}
                    {/* <EyeOff /> */}
                    <p onClick={handlepassword}> {showpassword ? <Eye className="absolute top-11 right-23" /> : <EyeOff className="absolute top-11 right-23" />} </p>
                    <Lock className="absolute left-7  top-11" />
                </div>
                <div className=" px-5 py-3  relative">
                    <p className="text-md font-semibold text-gray-700 ">confirm password</p>

                    <input value={formdata.confirmpassword} onChange={handlechange} type={confirmshowpassword ? "text" : "password"} name="confirmpassword" placeholder="confirm your password" className="border-1 border-gray-500  py-2 px-10  w-[90%] rounded-2xl focus:outline-none focus:border-pink-900" />
                    {errors.confirmpassword && <p className="text-red-600">{errors.confirmpassword} </p>}
                    <p onClick={handleconfirmpassword}>{confirmshowpassword ? < Eye className="absolute top-11 right-23" /> : < EyeOff className="absolute top-11 right-23" />}</p>
                    <Lock className="absolute left-7 top-11" />
                </div>
                <div className="flex gap-3 border   rounded-2xl  px-4 py-2 border-black items-center ">
                    <input type="checkbox" name="" id="" />
                    <p className="">I agree to the terms of service and privacy policy</p>
                </div>
                {/* {error && <p className="text-red-500">{error}</p>}
                {success && <p className="text-green-500">{success}</p>} */}
                <button type="submit" className="bg-purple-700 flex  gap-3 border-15   text-white font-semibold  ga"><UserRound className="text-white" /> <p>{load ? "creating..." : "create account"} </p></button>
                <div className=" border-gray-400 flex gap-4">
                    <p className=" text-gray-700 font-semibold">
                        Already have an account?
                    </p>
                    <Link to="/signin" className="text-fuchsia-700">sign in here</Link>


                </div>
                <button className="font-semibold bg-gray-200  border hover:bg-blue-200 w-[40%] rounded-1 cursor-pointer">back to home</button>
            </form>
           { ismodalopen && <div className="fixed flex justify-center items-center h-dvh  w-dvw">
                <div className="absolute h-dvh w-dvw bg-black opacity-50 ">

                </div>
                <div className="p-6  border h-[10%] w-[35%] bg-white z-10  gap-5 rounded-2xl">
                    <p className="text-2xl font-bold"> Hello </p>
                    <p>your account has completed suucesfully</p>
                    <Link to ="/SignIn" className="bg-blue-600 "> login</Link>
                    <button onClick={()=>Setismodalopen(false)} className=" bg-gray-500">close</button>  
                </div>
            </div>}
        </div>
    )
}
export default SignUp