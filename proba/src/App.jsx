import { useEffect, useState } from 'react'
import { Card } from './Components/Card'
import axios from 'axios'
import './App.css'

function App() {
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
          {/* <Card
            imagem="https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2021/10/coraline.jpg?w=1200&h=900&crop=1"
            id="1"
            apelido="Apelido"
            nome="Nome"
            sobrenome="Sobrenome"
            status="matriculado"
          ></Card>

          <Card
            imagem="https://upload.wikimedia.org/wikipedia/en/4/45/Jensen_Ackles_as_Dean_Winchester.png"
            id="1"
            apelido="Apelido"
            nome="Nome"
            sobrenome="Sobrenome"
            status="matriculado"
          ></Card> */}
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

export default App
