import { useNavigate } from "react-router-dom"

export const Home = () => {
    const navigate = useNavigate()

    const profile = () => {
        navigate('/profile')
    }
    const students = () => {
        navigate('/students')
    }

    return (
        <>
            <div className="h-[100%] w-[100%] flex justify-center items-center">

                <div className="h-[50%] w-[50%] flex justify-between items-center ">

                <button onClick={profile} className="text-white text-xl px-4 py-2 bg-blue-400">Profile</button>
                <button onClick={students} className="text-white text-xl px-4 py-2 bg-blue-400">Students</button>
                </div>
            </div>

        </>
    )
}