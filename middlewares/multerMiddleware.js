const multer = require('multer')

// create storagespace
const storage = multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,"./uploads")
    },
    filename:(req,file,callback)=>{
        callback(null,`image-${Date.now()}-${file.originalname}`)
    }
})

const multerMiddleware = multer({
    storage
})
module.exports = multerMiddleware