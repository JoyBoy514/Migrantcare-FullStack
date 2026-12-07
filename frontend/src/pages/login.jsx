import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/formschema/api";
import {jwtDecode} from "jwt-decode";
function Login() {
  const location =useLocation
  const navigate=useNavigate();
  const[logindata , setLogindata]=useState({
    name:" ",
    email:" ",
    password:" ",
    age:" "
  })
    function handlechange(e){
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name] : e.target.value
    })
  }
  const handleSubmit=async(Event)=>{
    Event.preventDefault();
   try{
    const response= await API.post("/api/auth/login",logindata)
    if (response.data.success===true){
      localStorage.setItem("token",response.data.user.token)

      const decode=jwtDecode(response.data.user.token)
      console.log(decode)

      if(decode.role==="admin"){
      alert("login success");
      navigate("/doctor/dashboard",{state:response.data.user})
      }  
    }
    else{
      alert("login success");
      navigate("/dashboard",{state: response.data.user})
    }
    console.log("Login response:" ,response.data);

   }catch(error){
    console.log(error.response.data);
   }

  }
    return(
        <>
        
    <main className=" min-h-screen flex items-center justify-center bg-sky-100 ">
        <div>
        <div className="w-[450px] ">
        </div>
        <div className="w-full max-w-2xl"></div>
    <form onSubmit={handleSubmit}
    className="w-full max-w-xl space-y-3 rounded-[34px] bg-white p-10 shadow-2xl">

      <h1 
        className="mb-6 text-center text-2xl font-bold text-blue-600">
        Login to your account
      </h1>
        
      <div>Email</div>
        
      <input type="email" required placeholder="Enter your email" name="email" onChange ={handlechange} 
         className="h-14 w-full rounded-xl border-2 border-gray-300 px-5 text-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" />  
        
      <div>Password</div>
        
          <input type="password" required placeholder="Enter your password" name="password" onChange ={handlechange} 
         className="h-14 w-full rounded-xl border-2 border-gray-300 px-5 text-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" />  
+
      <div>ForgetPassword</div> 

      <button typre ="submit"
        className="h-14 w-full rounded-xl bg-blue-600 text-lg font-bold text-white shadow-lg hover:bg-blue-700"
      >Submit</button>
    
    </form> 
    </div>
    </main>    
        </>
    
    )
}export default Login;