const customers = require('../models/customerModel')

exports.addCustomerController=async (req,res)=>{
    console.log("inside add customer details controller");
    console.log(req.body)


    const{id,customer,company,email,phone,value,tags,source,status}=req.body

    const image = req.file.filename

    console.log(id,customer,company,email,phone,value,tags,source,status,image)
    try{
        const existingcustomer = await customers.findOne({id})
        if(existingcustomer){
         return   res.status(406).json(" already exist...")
        }else{
            const newcustomer = new customers({
            id,customer,company,email,phone,value,tags,source,status,image   
                 })
            await newcustomer.save()
            res.status(200).json(newcustomer)
        }


    }catch(err){
        res.status(401).json(err)
    }

}

// get details

exports.allCustomerController=async(req,res)=>{

    searchKey = req.query.search
    console.log(searchKey)
    const query = {
        customer:{
            $regex:searchKey,$options:"i"
        }
    }
    // console.log("inside all project controller")

    try{
        const allCustomers = await customers.find(query)
        res.status(200).json(allCustomers)

    }catch(err){
        res.status(401).json(err)
    }
}

// delete
exports.removeCustomerController=async (req,res)=>{
    // fetch id using params
    const {id} =req.params
   
    try{
        const deleteCustomer = await customers.findByIdAndDelete({_id:id})
       
         res.status(200).json(deleteCustomer)
        


    }catch(err){
        res.status(401).json(err)
    }
}