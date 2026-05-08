const { default: mongoose } = require("mongoose");

const testimonialSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    message:{
        type:String,
        required:true,
    },
    image:{
        type:String,
    },
    rating:{
        type:Number,
        default:5
    },
},{timestamps:true})

const testimonialModel = mongoose.model("testimonials",testimonialSchema);

module.exports = testimonialModel;