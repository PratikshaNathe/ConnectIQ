import mongoose from "mongoose";


const connectDB = async () => {
try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("mongoDB connected successfully")
}
catch(error){
    console.log("Mongodb not connected",error.message);
    process.exit(1);
}
}

export default connectDB;