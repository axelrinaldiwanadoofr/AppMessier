
export class SqlDb
{
    constructor( dbSrvUrl, dbName )
    {
        this.dbSrvUrl = dbSrvUrl ;
        this.dbName = dbName ;
    }

    async exec( sql )
    {
        let request = this.dbSrvUrl + "/posts" ;
        let data = JSON.stringify({
            dbName: this.dbName,
            sql: sql
        }) ;

        let reponse = await window.fetch( request, {
            method: "POST",
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
              },
            body: data
        }) ;
        let jsonStr = await reponse.text() ;
        let jsonObject = JSON.parse( jsonStr ) ;
        return jsonObject ;
    }

}