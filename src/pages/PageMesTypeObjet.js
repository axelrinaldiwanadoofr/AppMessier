import {Page} from "./Page" ;
import {MesTypeObjet, DbMesTypeObjet } from "../messier/MesTypeObjet"
import {Controler} from "../mvc/Controler" ;
import { FormMesTypeObjet } from "../ihm/FormMesTypeObjet";
//import { liste_mes_typeobjet } from "../../index";

export class PageMesTypeObjet extends Page
{
    constructor( liste, template = "src/pages/PageMesTypeObjet_.html" )
    {
        super( template ) ;

        this.liste = liste ;
        this.index = 0 ;
        this.ctrl = new Controler() ;
    }

    async show( mainElement )
    {
        await this.render( mainElement ) ;

        mainElement.getElementsByClassName( "Next")[0].addEventListener( "click", ()=>
        {
            if( this.index < this.liste.length-1 )
            {
                this.index++ ;
                this.ctrl.updateAllViews( this.liste[this.index] ) ;
            }
        }) ;

        mainElement.getElementsByClassName( "Previous")[0].addEventListener( "click", ()=>
        {
            if( this.index > 0 )
            {
                this.index-- ;
                this.ctrl.updateAllViews( this.liste[this.index] ) ;
            }
        }) ;

        mainElement.getElementsByClassName( "Save")[0].addEventListener( "click", ()=>
        {
            DbMesTypeObjet.update( this.liste[this.index] ) ;
        }) ;

        this.ctrl.addView( new FormMesTypeObjet( "FormMesTypeObjet")) ;
        this.ctrl.updateAllViews( this.liste[this.index] ) ;
    }

    async remove()
    {
        this.ctrl.removeAllViews() ;
    }
}