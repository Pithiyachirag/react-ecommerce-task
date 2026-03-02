import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const savedUser = JSON.parse(localStorage.getItem("user"))

    if ( savedUser && savedUser.email === email &&
         savedUser.password === password ) {
         localStorage.setItem("isLoggedIn", true)

         const expiry = Date.now() + 5 * 60 * 1000
         localStorage.setItem("expiryTime", expiry)

         alert("Login successful")
         navigate("/dashboard")
} 
      else {
      alert("Invalid email or password")
    }
  }

  return (
    <div className="min-h-screen flex">

      <div className="hidden md:flex w-1/2 bg-blue-500 text-white items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="mt-2 text-sm">Login to continue</p>
        </div>
      </div>

      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100">
        <form onSubmit={handleSubmit} className="bg-white p-8 shadow-md w-80 rounded">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Login
          </h2>

          <input
            className="border w-full p-2 mb-3 rounded"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="border w-full p-2 mb-4 rounded"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="bg-blue-500 text-white w-full p-2 rounded">
            Login
          </button>

          <p className="text-sm text-center mt-4">
            Don't have an account?
            <span
              onClick={() => navigate("/")}
              className="text-blue-500 cursor-pointer ml-1"
            >
              Register
            </span>
          </p>
        </form>
      </div>

    </div>
  )
}



export default Login