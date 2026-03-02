import { useState } from "react";
import { useNavigate } from "react-router-dom"

function Register() {
    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
   
    const handleSubmit = (e) => {
        e.preventDefault()

        const user = {name, email,password }
        localStorage.setItem("user",JSON.stringify(user))

        alert("Register sucessful")
        navigate("/login")
    }

    return (
        <div className="min-h-screen flrex item-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-6 shadow w-80">
                <h2 className="text-xl font-bold mb-4">Register</h2>

                <input
                className="border w-full p-2 mb-3"
                placeholder="Name"
                onChange={(e) => setName(e.target.value)}
                />

                <input
                className="border w-full p-2 mb-3"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                />

                <input
                className="border w-full p-2 mb-3"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                />

                <button className="bg-blue-500 text-white w-full p-2">
                    Register
                </button>

            </form>
        </div>
    )
}
export default Register