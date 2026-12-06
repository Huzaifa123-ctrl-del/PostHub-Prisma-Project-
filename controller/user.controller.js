import prisma from "../DB/db.config.js";
import bcrypt from "bcrypt";
export  const  createUser =async (req,res)=>{
  const {name,email,password} =req.body;

  const findUser = await prisma.user.findUnique({
    where:{
      email:email
    }
  })
  if(findUser){
    return res.json({status:400,message:"User already exist"})
  }
  const hash=crypto.createHash("sha256").update(password).digest("hex");
  const newUser=await prisma.user.create({
    data :{
      name:name,
      email:email,
      password:hash
    }
  })
  return res.json({status:200,data:newUser,message:"User created successfully"})
}

export const updateUser = async(req,res)=>{
  const userId=req.params.id;
 const {name,email,password} =req.body;
  await prisma.user.update({
    where:{
      id:Number(userId)
    },
    data:{
      name,
      email,
      password
    }

  })
  await res.json({status:200,message:"User Updated successfully"})
}
export const getUser= async(req,res)=>{
const users=await prisma.user.findMany({
 include:{
  post:{
    select:{
      title:true,
      comment_count:true
    }
  }
 }
})
return res.json({status:200,message:"User gets Successfully",data:users})
}

export const showUser=async(req,res)=>{
  const userId=req.params.id;
  const user=await prisma.user.findFirst({
    where:{
      id :Number(userId)
    }
  })
  return res.json({status:200,data:user})
}
export const deleteUser=async(req,res)=>{
    const userId=req.params.id;
await prisma.user.delete({
  where:{
    id:Number(userId)
  }
})
res.json({status:200,message:"User deleted succesfully"})
}
