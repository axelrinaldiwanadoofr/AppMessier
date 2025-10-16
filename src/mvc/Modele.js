

export class Modele
{
    constructor()
    {

    }

    getHash()
    {
        let hash = "" ;
        for( let name in this )
        {
            if( typeof( this[name] ) != "function" )
                hash += this[name].toString() ;
        }
        return hash ;
    }
}