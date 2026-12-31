//schema

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true
        },

        username:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true
        },
        password:{
            type:String,
            required:true,
        },
        avatar:{
            type:String,
            default:""
        },
        bio:{
            type:String,
            default:"",
            maxlength:150
        },
        followers:[{
            type:mongoose.Schema.Types.ObjectId, ref:"User"
        }],
        following:[{
            type:mongoose.Schema.Types.ObjectId, ref:"User"
        }],

        //yet to add in upcoming session
        //bookmark post
        saved:[{
            type:mongoose.Schema.Types.ObjectId, ref:"Post"
        }]
    },
    {timestamps:true} //automatically add 2 fields   :  createdAt and updatedAt
)

//never send the password in response
//whenever we conver user data into json this will removes the password before sending to the frontend
userSchema.set("toJSON",{
    transform:(doc,user)=>{
        delete user.password;
        return user
    }
})

export default mongoose.model("User",userSchema)