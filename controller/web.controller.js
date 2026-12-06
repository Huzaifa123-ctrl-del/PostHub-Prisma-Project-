import prisma from "../DB/db.config.js";

export const homePage = async (req, res) => {
  try {
    const query = req.query.q || "";

    const posts = await prisma.post.findMany({
      where: query
        ? {
            OR: [
              {
                title: {
                  contains: query,
                  mode: "insensitive",
                },
              },
              {
                desc: {
                  contains: query,
                  mode: "insensitive",
                },
              },
            ],
          }
        : {},
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        created_at: "desc",
      },
    });

    return res.render("posts/index", {
      posts,
      query,
    });
  } catch (error) {
    console.error("Homepage Error:", error);
    return res.status(500).send("Something went wrong");
  }
};


// Show single post
export const showPostPage = async (req, res) => {
  try {
    const postId = Number(req.params.id);

    const post = await prisma.post.findUnique({
      where: {
        id: postId,
      },
      include: {
        user: true,
        comment: {
          include: {
            user: true,
          },
          orderBy: {
            created_at: "desc",
          },
        },
      },
    });

    if (!post) {
      return res.status(404).send("Post not found");
    }

    // Fetch all users
    const users = await prisma.user.findMany();

    return res.render("posts/show", {
      post,
      users,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send("Something went wrong");
  }
};

// Show create post page
export const createPostPage = async (req, res) => {
  try {
    const users = await prisma.user.findMany();

    return res.render("posts/create", { users });
  } catch (error) {
    console.error(error);
    return res.status(500).send("Something went wrong");
  }
};

// Create new post
export const storePost = async (req, res) => {
  try {
    const { user_id, title, desc } = req.body;

    if (!user_id || !title?.trim() || !desc?.trim()) {
      return res.status(400).send("All fields are required");
    }

    await prisma.post.create({
      data: {
        user_id: Number(user_id),
        title: title.trim(),
        desc: desc.trim(),
      },
    });

    return res.redirect("/");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to create post");
  }
};

// Create comment
export const storeComment = async (req, res) => {
  try {
    const { user_id, comment } = req.body;
    const postId = Number(req.params.postId);

    console.log("Post ID:", postId);
    console.log("User ID:", user_id);
    console.log("Comment:", comment);

    if (!Number.isInteger(postId) || postId <= 0) {
      return res.status(400).send("Invalid Post ID");
    }

    if (!user_id || !comment?.trim()) {
      return res.status(400).send("All fields are required");
    }

    await prisma.$transaction(async (tx) => {
      await tx.comment.create({
        data: {
          user_id: Number(user_id),
          post_id: postId,
          comment: comment.trim(),
        },
      });

      const updatedPost = await tx.post.update({
        where: { id: postId },
        data: {
          comment_count: {
            increment: 1,
          },
        },
      });

      console.log("Updated Comment Count:", updatedPost.comment_count);
    });

    return res.redirect(`/posts/${postId}`);
  } catch (error) {
    console.error("Store Comment Error:", error);
    return res.status(500).send("Unable to add comment");
  }
};

// Delete comment
export const removeComment = async (req, res) => {
  try {
    const postId = Number(req.params.postId);
    const commentId = req.params.commentId;

    await prisma.$transaction(async (tx) => {
      const comment = await tx.comment.findUnique({
        where: { id: commentId },
      });

      if (!comment || comment.post_id !== postId) {
        throw new Error("Comment not found");
      }

      await tx.comment.delete({
        where: { id: commentId },
      });

      await tx.post.update({
        where: { id: postId },
        data: {
          comment_count: {
            decrement: 1,
          },
        },
      });
    });

    return res.redirect(`/posts/${postId}`);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Unable to delete comment");
  }
};
