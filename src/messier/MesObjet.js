import { Modele } from "../mvc/Modele";

export class MesObjet extends Modele
{
    constructor( id=null, nom=null, constellation=null, codeType=null, periodeVisibilite=null, magnitude=null, diametreApparent=null )
    {
        super() ; //Appel du constructeur de Modele

        // On cree et initialise les attributs
        this.id = id ;
        this.nom = nom ;
        this.constellation = constellation ;
        this.codeType = codeType ;
        this.periodeVisibilite = periodeVisibilite ;
        this.magnitude = magnitude ;
        this.diametreApparent = diametreApparent ;
    }
}