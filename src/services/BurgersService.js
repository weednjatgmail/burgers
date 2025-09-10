import { BurgersController } from "../controllers/BurgersController.js"
import { dbContext } from "../db/DbContext.js"




class BurgersService {

    // async getTest() {


    // }

    async getBurgers() {

        const burgers = await dbContext.Burgers.find()




    }

    async createBurger(burgerData) {

        const burger = await dbContext.Burgers.create(burgerData)
        return burger





    }


}

export const burgersService = new BurgersService()