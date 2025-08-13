import { refresh } from "aos";
import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: [true,"Please provide name"],
    },
    email:{
        type:String,
        required: [true,"Please provide email"],
        unique:true
    },
    password:{
        type:String,
        required: [true,"Please provide password"],
    },
    avatar:{
        type:String,
        default:""
    },
    mobile:{
        type:String,
        default:""
    },
    refreshToken:{
        type:String,
        default:""
    },
    verify email:{
        type:Boolean,
        default:false
    },
    lastlogin date:{
        type:Date,
        default:""
    },
    status:{
        type:String,
        enum:["active","inactive","suspended"],
        default:"active"
    },
    address:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Address",
    },
    shooping cart:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"order",
    },
    orderhist :[
       { type:mongoose.Schema.Types.ObjectId,
        ref:"order",}
    ],
    forgot password otp:{
        default: null
    },
    forgot password expire:{
        type:Date,
        default:""
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    }
},{
    timestamps:true
})

const usermodel = mongoose.model("user",userSchema)
export default usermodel


