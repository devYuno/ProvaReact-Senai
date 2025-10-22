export const Projeto = ({id, nome, status}) => {
    return (
        <div className="h-30 w-40 bg-blue-200 rounded-xl font-bold p-2">
            <p>ID: {id}</p>
            <p>{nome}</p>
            <p>Status: {status}</p>
        </div>
    )
}