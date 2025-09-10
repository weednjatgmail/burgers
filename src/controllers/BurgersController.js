import { burgersService } from "../services/BurgersService.js"
import BaseController from "../utils/BaseController.js"




export class BurgersController extends BaseController {

    constructor() {
        super('api/burgers')
        this.router
            .get('/test', this.getTest)

            //Building the API 
            .get('/yummy', this.getBurgers)


    }

    async getTest(request, response, next) {

        try {
            // const test = await burgersService.getTest()
            response.send('🍔 test success')

        }
        catch (error) {
            next(error)

        }

    }
    async getBurgers(request, response, next) {
        try {
            const burgers = await burgersService.getBurgers()
            response.send('🍔 burgers')

        }
        catch (error) {
            next(error)
        }

    }


}