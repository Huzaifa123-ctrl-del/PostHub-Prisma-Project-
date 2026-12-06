import prisma from "../DB/db.config.js";

export const getComment = async (req, res) => {
  const comment = await prisma.comment.findMany({});
  return res.json({ status: 200, data: comment });
}

export const createComment = async (req, res) => {
  const { user_id, post_id,comment } = req.body;

  // Increase the comment
await prisma.post.update({
  where:{
    id:Number(post_id)
  },
  data:{
    comment_count:{
      increment:1
    }

  }
})

  const newComment = await prisma.comment.create({ // <-- yahan await lag gaya
    data: {
      user_id: Number(user_id),
      post_id:Number(post_id),
      comment
    }
  });

  return res.json({ status: 200, data: newComment, message: "Comment created successfully" });
}

export const showComment =async(req,res)=>{
   const commentId=req.params.id;
   const comment=await prisma.comment.findFirst({
    where:{
      id:commentId
    }
   });
   return res.json({status:200,data:comment,message:"Here Your Comment"})
}

export const deleteComment = async(req,res)=>{
  const commentId=req.params.id;
    // descrease the comment
await prisma.post.update({
  where:{
    id:Number(post_id)
  },
  data:{
    comment_count:{
      decrement:1
    }

  }
})
  await prisma.comment.delete({
    where:{
      id:Number(commentId)
    }
  })
  res.json({status:200,message:"Comment was Deleted Successfully"})
}
