import { MesTypeObjet } from "./src/messier/MesTypeObjet"
import { PageMesTypeObjet } from "./src/pages/PageMesTypeObjet" ;
import { Router } from "./src/pages/Router";
import { Controler } from "./src/mvc/Controler" ;
import { SqlDb } from "./src/db/SqlDb" ;

let sqlDb = new SqlDb( "src/php/dbSrv.php", "messier" ) ;

let result = await sqlDb.exec( "select * from typeobjet" ) ;
console.log( result ) ;

let liste_mes_typeobjet = [] ;

liste_mes_typeobjet.push( new MesTypeObjet( "AG", "Amas globulaires") ) ;
liste_mes_typeobjet.push( new MesTypeObjet( "AO", "Amas ouvert") ) ;
liste_mes_typeobjet.push( new MesTypeObjet( "ED", "Etoile double") ) ;

let router = new Router( "MenuItem", "main" ) ;
router.addPage( "PageMesTypeObjet", new PageMesTypeObjet( liste_mes_typeobjet ) ) ;

Controler.startUpdating() ;
