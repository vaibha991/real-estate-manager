import User from "../models/user.model.js";
import bcrypt from 'bcryptjs'

export const register =  async(req,res) =>  {
    try {
        const {name,password, email, role} = req.body;
        const userExits = await User.findOne({email});// for onetime user email

        if(userExits) {
            return res.status(400).json({
                message : "User already exists"
            })
        }
        const hashedPssword = await bcrypt.hash(password, 10);
        const verficationToken = Math.floor(100000 + Math.random() * 900000).toString();

        const user = await User.create({
            name,
            email,
            password : hashedPssword,
            role,
            isApproved : role === "seller" ? false : true,
            verficationToken
        });
        try {
            
        } catch (error) {
            
        }
    }
    catch(error) {

    }
    
}