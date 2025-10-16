
export class SqlDb
{
    constructor( dbSrvUrl, dbName )
    {
        this.dbSrvUrl = dbSrvUrl ;
        this.dbName = dbName ;
    }

    async exec( sql )
    {
        let request = this.dbSrvUrl + "?dbName=" + this.dbName + "&sql=" + sql ;

        let reponse = await window.fetch( request, {method: "GET"}) ;
        let jsonStr = await reponse.text() ;
        let jsonObject = JSON.parse( jsonStr ) ;
        return jsonObject ;
    }

}