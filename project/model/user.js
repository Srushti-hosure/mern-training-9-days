const mongoose=require("mongoose")
const validator=require("validator")
const userSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true,
            unique:true,
            validator(value){
                if(!validator.isEmail(value)){
                    throw new Error("Email is not valid😓")
                }
            }
        },
        password:{
            type:String,
            required:true,
            validator(value){
                if(!validator.isStrongPassword(value)){
                    throw new Error("password is weak😥")
                }
            }

        }
    }
)
module.exports=mongoose.model("user",userSchema)