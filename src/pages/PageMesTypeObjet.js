import {Page} from "./Page" ;
import {MesTypeObjet } from "../messier/MesTypeObjet"
import {Controler} from "../mvc/Controler" ;
import { FormMesTypeObjet } from "../ihm/FormMesTypeObjet";
//import { liste_mes_typeobjet } from "../../index";

export class PageMesTypeObjet extends Page
{
    constructor( liste, template = "src/pages/PageMesTypeObjet_.html" )
    {
        super( template ) ;

        this.liste = liste ;
        this.ctrl = new Controler() ;
    }

    async show( mainElement )
    {
        await this.render( mainElement ) ;

        this.ctrl.addView( new FormMesTypeObjet( "FormMesTypeObjet")) ;
        this.ctrl.updateAllViews( this.liste[0] ) ;
    }

    async remove()
    {
        this.ctrl.removeAllViews() ;
    }
}