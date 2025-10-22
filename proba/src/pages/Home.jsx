import { useNavigate } from "react-router-dom"

export const Home = () => {
    const navigate = useNavigate()

    const handleNavigate = () => {
        navigate('/profile')
    }
    return (
        <>
           <button onClick={handleNavigate} className="text-white text-xl px-4 py-2 bg-blue-400">Profile</button>
        </>
    )
}