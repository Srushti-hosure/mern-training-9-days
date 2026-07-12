const User=require("../model/user")
const brcypt = require("bcrypt")

const createacc=async(req,res)=>{
    try{
        const{name,email,password}=req.body
        const hashpassword=await brcypt.hash(password,10);
        const response=await User.create({name,email,password:hashpassword})
        res.json({
            message:`Account created successfully ${response.name}`,
            response
        })


    }catch(e){
       res.status(401).send("something went worng:😒",e.message)
    }
}


const loginacc = async (req, res) => {
  try {
    const { email, password } = req.body
    const usercheck = await User.findOne({ email });
    if (!usercheck) {
      throw new Error("email is not found🤦‍♀️");
    }

    const passwordcheck=await brcypt.compare(password,usercheck.password)
    if(!passwordcheck){
      throw new Error("password is invalid😒");
      
    }
    res.send("Successfully login❤️")
  } catch (e) {
    res.status(401).send(e.message)
  }
}
module.exports={createacc,loginacc}