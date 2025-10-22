import { useEffect, useState } from 'react'
import { Card } from '../Components/Card'
import axios from 'axios'

export const Students = () => {
    const [alunas, setAlunas] = useState([])

    useEffect(() => {
        getAlunas()
    }, [])

    const getAlunas = async () => {
        const response = await axios.get("https://avaliacao-bosch.onrender.com/all")
        setAlunas(response.data)
        console.log(response.data)
    }

    return (
        <>
            <div className='h-screen w-screen flex justify-center items-center'>
                <div className='h-[90%] w-[90%] flex flex-wrap justify-center'>
                    {alunas.map((aluna) => (
                        <div key={aluna.id}>
                            <Card
                                imagem={aluna.imagem}
                                id={aluna.id}
                                nome={aluna.nome}
                                sobrenome={aluna.sobrenome}
                                apelido={aluna.apelido ? aluna.apelido : "Sem apelido"}
                                status={aluna.status}
                            />
                        </div>
                    ))}

                </div>

            </div>
        </>
    )
}