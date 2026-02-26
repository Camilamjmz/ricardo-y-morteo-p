import "./card.css"// importamos 


// cada componente se crea dentro de una función y
//  este compojnente card lo importamos en app.tsx
interface Props{//interface define las propiedades que pertenecen al objeto, o los tipos de datos del componente 
nombre:string;
imagen:string;
estado:string;
}

function Card({nombre,imagen,estado}:Props) {

    return(
        <>
        <div className="card">
        <img src={imagen} alt="" />
            <div className="infoCard">
                <h3>{nombre}</h3>
                <h5>{estado}</h5>
            </div>
        </div>
        </>
    )
}

export default Card

//Aquí exportamos componente card






