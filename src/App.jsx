import { LogIn } from "lucide-react";
import React, { useState } from "react";
import 'animate.css';
import { useForm } from "./zustand/useForm";

const App = ()=>{
const {formData,setFormData} = useForm()
  const [form,setForm] = useState(formData)

  const handleFormValue = (e)=>{
       const input = e.target
       const name = input.name
       const value = name === "remember_me" ? input.checked : input.value
       setForm(prev=>({...prev,[name]:value}))
  }

  const handleSubmit = (e)=>{
   e.preventDefault()
   if(form.remember_me)
   {
    setFormData(form)
   }else{
    setFormData({
      username:'',
      password:'',
      remember_me:false
    })
   }
  
   console.log(form)  //used further operation
  }

  return(
    <div className="bg-gray-200 h-screen flex justify-center items-center overflow-hidden">
      <div className="w-lg bg-white p-8 rounded-lg shadow-lg animate__animated animate__slideInUp animate__fast">
        <h1 className="text-3xl text-gray-600 font-bold">Sign in</h1>
        <p className="text-gray-600 mb-4">Enter your username and password</p>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label className="font-medium text-slate-600">Username</label>
            <input 
            type="email"
            name="username"
            placeholder="username@gmail.com"
            className="p-3 rounded-lg border border-gray-300"
            required
            value={form.username}
            onChange={handleFormValue}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-medium text-slate-600">Password</label>
            <input 
            type="pasword"
            name="password"
            placeholder="**********"
            className="p-3 rounded-lg border border-gray-300"
            required
            value={form.password}
            onChange={handleFormValue}
            />
          </div>
          <div className="flex gap-2 items-center">
            <input 
            type="checkbox"
            name="remember_me"
            className="w-5 h-5 accent-blue-500 rounded-md border-gray-300 focus:ring-blue-600"
            checked={form.remember_me}
            onChange={handleFormValue}
            />
            <label>Remember Me</label>
          </div>
          <button className="mt-3 p-3 rounded-lg hover:bg-blue-600 active:scale-80 duration-300 text-white bg-blue-500 flex items-center justify-center">
            <LogIn className="w-4 h-4 mr-1"/>
            Sign In
          </button>
        </form>
      </div>

    </div>
  )

}

export default App