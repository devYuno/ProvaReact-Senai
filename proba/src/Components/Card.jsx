export const Card = ({imagem, id, nome, sobrenome, status, apelido}) => {
    return (
        <div className="h-80 w-60 flex justify-center items-center">
            <div className="h-70 w-50 flex flex-col items-center justify-center">
                <img src={imagem} alt="" className="h-40 w-auto" />
                <p className="font-bold">ID: {id}</p>
                <p className="text-pink-600 font-bold text-xl">{apelido}</p>
                <p className="text-center">{nome} {sobrenome}</p>
                <p className="italic">Status: {status}</p>
                
            </div>
        </div>
    )
}