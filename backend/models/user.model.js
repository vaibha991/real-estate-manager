import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email : {
        type: String,
        required: true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type : String,
        enum : ["buyer", "seller", "admin"],
        default : "buyer"
    },
    phone : {
        type: String
    },
    isBlocked : {
        type : Boolean,
        default : false
    },
    address: {
        type: String
    },
    profilePic: {
        type: String
    },
    isApproved: {
        type : String
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    verficationToken : {
        type : String
    },
    resetPasswordToken : {
        type : String
    },
    resetPasswordExpire: {
        type : Date
    }
}, {
    timestamps : true
});

const User = mongoose.model("User, userschema");
export default User;