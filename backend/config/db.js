import mongoose from "mongoose";

export const connectDB = () => {
    mongoose.connect("mongodb+srv://bhatt15vaibhav_db_user:Xj5W2TPMCqL38FjW@cluster0.1avjcu7.mongodb.net/RealState1")
        .then(() => console.log("DB CONNECTED"))
        .catch(err => console.log(err));
};