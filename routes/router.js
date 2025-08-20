const express = require('express')

const customercontroller=require("../controllers/customerController")
const multerMiddleware = require('../middlewares/multerMiddleware')



const router = new express.Router()



router.post("/save",multerMiddleware.single('image'),customercontroller.addCustomerController)
router.get("/all-customers",customercontroller.allCustomerController)
router.delete("/customers/:id/remove",customercontroller.removeCustomerController)



module.exports=router