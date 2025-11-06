
export class SqlDb
{
    constructor( dbSrvUrl, dbName )
    {
        this.dbSrvUrl = dbSrvUrl ;
        this.dbName = dbName ;
    }

    async exec( sql )
    {
        let request = this.dbSrvUrl ;

        let data = new FormData() ;
        data.append( "dbName", this.dbName ) ;
        data.append( "sql", sql ) ;
        
        let reponse = await window.fetch( request, {
            method: "POST",
            body: data
        }) ;

        let jsonStr = await reponse.text() ;
        let jsonObject = JSON.parse( jsonStr ) ;
        return jsonObject ;
    }

    /*
    async exec( sql )
    {
        let request = this.dbSrvUrl + "?dbName=" + this.dbName + "&sql=" + sql ;
        let data = JSON.stringify({
            dbName: this.dbName,
            sql: sql
        }) ;

        let reponse = await window.fetch( request, {
            method: "GET",
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
              }
        }) ;
        let jsonStr = await reponse.text() ;
        let jsonObject = JSON.parse( jsonStr ) ;
        return jsonObject ;
    }
*/
}