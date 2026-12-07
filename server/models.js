import mongoose from 'mongoose';
export const User=mongoose.model('User',new mongoose.Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true},password:{type:String,required:true,select:false}},{timestamps:true}));
export const Task=mongoose.model('Task',new mongoose.Schema({title:{type:String,required:true,trim:true},description:String,status:{type:String,enum:['To do','In progress','Done'],default:'To do'},owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}},{timestamps:true}));
