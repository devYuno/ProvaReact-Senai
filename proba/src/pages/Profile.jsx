import axios from "axios"
import { useEffect, useState } from "react"
import { Habilidade } from "../components/Habilidade"
import { Projeto } from "../components/Projeto"

export const Profile = () => {
    const [profile, setProfile] = useState({})
    const [endereco, setEndereco] = useState({})
    const [habilidades, setHabilidades] = useState([])
    const [projetos, setProjetos] = useState([])


    useEffect(() => {
        getProfile()
    }, [])

    const getProfile = async () => {
        const response = await axios.get("https://avaliacao-bosch.onrender.com/usuario")
        setProfile(response.data)
        setEndereco(response.data.endereco)
        setHabilidades(response.data.habilidades)
        setProjetos(response.data.projetos)
    }

    return (
        <div className="h-screen w-full bg-blue-400 flex justify-center items-center">
            <div className="h-[80%] w-[80%] flex flex-row">
                <div className="h-auto w-[50%]">
                    <img className="mb-10 rounded-full h-50" src="data:image/jpeg;base64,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" alt="" />
                    <p className="font-bold text-5xl text-white">{profile.nome}</p>
                    <p className="font-bold text-white">ID: {profile.id}</p>
                    <p className="text-white">Idade: {profile.idade}</p>
                    <p className="text-white">E-mail: {profile.email}</p>
                    <p className="text-white">Status: {profile.ativo ? "Ativo" : "Desativado"}</p>
                    <p className="text-white">Endereço: {endereco.rua}, {endereco.numero} - {endereco.cidade}/{endereco.estado}</p>
                </div>
                <div className="h-auto w-[50%] flex flex-col ">
                    <p className="font-bold text-white text-3xl">PROJETOS</p>
                    <div className="flex flex-row justify-between">

                        {projetos.map((projeto) => (
                            <div key={projeto.id}>
                                <Projeto id={projeto.id} nome={projeto.nome} status={projeto.status} />
                            </div>
                        ))}
                    </div>

                </div>
            </div>

        </div>
    )
}