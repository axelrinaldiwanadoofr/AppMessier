import { MesTypeObjet } from "./src/messier/MesTypeObjet"
import { PageMesTypeObjet } from "./src/pages/PageMesTypeObjet" ;
import { Router } from "./src/pages/Router";
import { Controler } from "./src/mvc/Controler" ;

let liste_mes_typeobjet = [] ;

liste_mes_typeobjet.push( new MesTypeObjet( "AG", "Amas globulaires") ) ;

let router = new Router( "MenuItem", "main" ) ;
router.addPage( "PageMesTypeObjet", new PageMesTypeObjet( liste_mes_typeobjet ) ) ;

Controler.startUpdating() ;
