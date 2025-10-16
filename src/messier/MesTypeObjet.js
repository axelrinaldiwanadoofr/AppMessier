
import { Modele } from "../mvc/Modele";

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
}