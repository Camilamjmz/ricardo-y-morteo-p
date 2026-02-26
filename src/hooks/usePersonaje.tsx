import { useEffect,useState } from "react";
import type{ Personaje } from "../type/personaje";

//aquí empezamos a crear costume hook----------------------------------

const usePersonaje=()=>{
    
    const[personaje, setPersonaje]=useState<Personaje[]>([])
        
    const traerPersonaje= async()=>{
            try{
                        
            const respuesta=await fetch("https://rickandmortyapi.com/api/character")
            
            const datos=await respuesta.json()
                        
            const listadoReal=datos.results.map((p:any) => ({
                id:p.id,
                imagen:p.image,
                nombre:p.name,
                estado:p.status
            }));//llamamos los elementos como estan en la api
            
            setPersonaje(listadoReal)

        }catch(error){ 
            console.error("Error al traer personaje", error);
        }
    };

        useEffect(()=>{
            traerPersonaje()
        },[])

        
    return {personaje}
    }

export default usePersonaje;

