import BaseRouter from "./baseRouter.js";
import multer from '../services/multer.js'
import __dirname from "../utils.js";
import path from 'path'

class homeRouter extends BaseRouter {
    init () {
        this.get( '/', function ( req, res, next ) {
            res.sendFile( path.join( __dirname, 'views/main.html' ) );
        }) 
        // this.post( '/', multer.array( 'files' ), function ( req, res, next ) {
        //     let data = req.body.text
        //     itemsManager.createItem( data )
        //     res.send( { status: 'success', message: true } )
        // })
        // this.get( '/items', async function ( req, res, next ) {
        //     let items = await itemsManager.getItems()
        //     res.send( items )
        // })
        // this.get( '/item/:page', async function ( req, res, next ) {
        //     let page = Number( req.params.page )
        //     let item = await itemsManager.paginate( page )
        //     res.send( item )
        // })
    }
}

export default new homeRouter().getRouter()