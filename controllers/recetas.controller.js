import * as service from "../services/recetas.services.js";
import * as views from "../views/recetas.views.js";


export function getRecetas(req, res) {
  service.getRecetas().then((recetas) => {
    res.send(views.createRecetasListPage(recetas));
  });
}

export function getRecetaById(req, res) {
  const id = req.params.id;
  service.getRecetaById(id).then((receta) => {
    if (receta) {
      res.send(views.createDetailPage(receta));
    } else {
      res.send(views.errorPage());
    }
  });
}