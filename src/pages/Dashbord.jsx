import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate()

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn")
        const expiryTime = localStorage.getItem("expiryTime")

        if (!isLoggedIn || Date.now() > expiryTime) {
            localStorage.removeItem("isLoggedIn")
            localStorage.removeItem("expiryTime")
            navigate("/login")
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn")
        localStorage.removeItem("expirtTime")
        navigate("/login")

    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold">Welcome to Dashbord</h1>

            <div className="mt-4 space-x-4">
                <button
                    onClick={() => navigate("/products")}
                    className="bg-blue-500 text-white px-4 py-2"
                >
                    Products
                </button>

                <button
                    onClick={() => navigate("/cart")}
                    className="bg-green-500 text-white px-4 py-2"
                >
                    Cart
                </button>
                <button
                    onClick={() => navigate("/profile")}
                    className="bg-purple-500 text-white px-4 py-2"
                >
                    Profile
                </button>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2"
                >
                    Logout
                </button>
            </div>
        </div>
    )
}

export default Dashboard