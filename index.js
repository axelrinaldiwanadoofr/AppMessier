import { MesTypeObjet, DbMesTypeObjet } from "./src/messier/MesTypeObjet"
import { PageMesTypeObjet } from "./src/pages/PageMesTypeObjet" ;
import { Router } from "./src/pages/Router";
import { Controler } from "./src/mvc/Controler" ;
import { SqlDb } from "./src/db/SqlDb" ;

let sqlDb = new SqlDb( "src/php/dbSrv.php", "messier" ) ;
DbMesTypeObjet.setDb( sqlDb ) ;

// Charge tous les types d'objet Messier
let liste_mes_typeobjet = [] ;

let result = await sqlDb.exec( "select * from typeobjet" ) ;

result.forEach( (mesTypeData)=> 
{
    liste_mes_typeobjet.push( DbMesTypeObjet.build( mesTypeData )) ;
});

let router = new Router( "MenuItem", "main" ) ;
router.addPage( "PageMesTypeObjet", new PageMesTypeObjet( liste_mes_typeobjet ) ) ;

Controler.startUpdating() ;
