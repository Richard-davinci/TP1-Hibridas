import * as services from "../../services/recetas.services.js"

export function getRecetas(req, res){
  services.getRecetas(req.query)
    .then( recetas => res.status(200).json(recetas) )
}


export function getRecetaById(req, res){
    const id = req.params.id
    services.getRecetaById(id)
        .then( receta => {
            if(receta){
                res.status(200).json(receta)
            }else{
                res.status(404).json({message: "Recurso no encontrado"})
            }
        } )
}
