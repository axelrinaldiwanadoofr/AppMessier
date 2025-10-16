
import {MesTypeObjet} from "../messier/MesTypeObjet"
import {FormView} from "../mvc/FormView"

export class FormMesTypeObjet extends FormView
{
    // idForm: Identifiant de la balise HTML contenant le formulaire
    constructor( idForm, template="src/ihm/FormMesTypeObjet_.html" )
    {
        super( idForm, template ) ;
    }

    async updateView( modele )
    {
        let result = await super.updateView( modele ) ; // Appel de updateView de la classe mère View

        this.updateInputElement( "code" ) ;
        this.updateInputElement( "libelle" ) ;
        return result ;
    }

    updateModele()
    {
        this.updateModeleFromInputElement( "code" ) ;
        this.updateModeleFromInputElement( "libelle" ) ;
    }

    onError( message )
    {
        alert( "FormMesTypeObjet: erreur: " + message ) ;
    }
}