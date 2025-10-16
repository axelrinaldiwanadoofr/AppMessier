
import { Modele } from "../mvc/Modele";
import { SqlDb } from "../db/SqlDb" ;

export class MesTypeObjet extends Modele
{
    constructor( code=null, libelle=null )
    {
        super() ; //Appel du constructeur de Modele

        // On cree et initialise les attributs
        this.code = code ;
        this.libelle = libelle ;
    }
}

export class DbMesTypeObjet
{
    constructor()
    {

    }

    static build( jsonData )
    {
        return new MesTypeObjet( jsonData["code"], jsonData["libelle"] ) ;
    }

    static update( typeObjet )
    {
        if( DbMesTypeObjet.db )
        {
            let sql = "update typeobjet set libelle='" + typeObjet.libelle + "' where code = '" + typeObjet.code + "'" ;
            this.db.exec( sql ) ;
        }
    }

    static setDb( db )
    {
        DbMesTypeObjet.db = db ;
    }

    static db ;
}