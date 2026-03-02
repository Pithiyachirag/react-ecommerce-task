import { useEffect, useState } from "react";


function Profile () {
    const [name, setname] = useState("")
    const [email, setEmail] = useState("")

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"))
        if (user) {
            setEmail(user.email)
            setname(user.name || "")
        }

    },[])
    const handleSave = () => {
        const user = { name, email }
        localStorage.setItem("user", JSON.stringify(user))
        alert("Profile updated")
    }
    return (
        <div className="p-6 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">Profile</h1>

            <label>Name</label>
            <input
                className="border w-full p-2 mb-3"
                value={name}
                onClick={(e) => setName(e.target.value)}
            />
            <label>Email</label>
            <input
                className="border w-full p-2 mb-3"
                value={email}
                disabled
                />
            <button
                onClick={handleSave}
                className="bg-blue-500 text-white px-4 py-2"

            >
                Save
            </button>
        </div>
    )
}

export default Profile