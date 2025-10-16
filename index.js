import { MesTypeObjet } from "./src/messier/MesTypeObjet"
import { PageMesTypeObjet } from "./src/pages/PageMesTypeObjet" ;
import { Router } from "./src/pages/Router";
import { Controler } from "./src/mvc/Controler" ;

let liste_mes_typeobjet = [] ;

liste_mes_typeobjet.push( new MesTypeObjet( "AG", "Amas globulaires") ) ;
liste_mes_typeobjet.push( new MesTypeObjet( "AO", "Amas ouvert") ) ;
liste_mes_typeobjet.push( new MesTypeObjet( "ED", "Etoile double") ) ;

let router = new Router( "MenuItem", "main" ) ;
router.addPage( "PageMesTypeObjet", new PageMesTypeObjet( liste_mes_typeobjet ) ) ;

Controler.startUpdating() ;
