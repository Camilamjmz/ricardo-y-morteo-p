


//Creamos un type para asegurarnos que los datos tengan la forma correcta y evitar errores.
//La utilizaremos en usePersonaje para definir que el estado solo puede guardar un arreglo,
//de objetos tipo "Personaje".
//Un tipo es una variable que dice "esta variable debe tener esta forma".
//Todo personaje debe tener: imagen, nombre, estado

export type Personaje={
    id:number,
    imagen:string,
    nombre:string,
    estado:string
}



//Es parecido al interface Props que tenemos en card.tsx, pero esas propiedades
//solo sirven dentro de card.tsx, si yo necesitara la misma estructura en otro archivo
//tendría que copiarla y estaría repitiendo código. En cambio type la podría importar en
//app, card, usePersonaje.