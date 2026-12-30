import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/AppError.js";

function mapBlogPost<
  T extends {
    topics: { topic: { id: string; name: string; slug: string } }[];
  },
>(post: T) {
  const { topics, ...rest } = post;
  return {
    ...rest,
    topics: topics.map((item) => item.topic),
  };
}

export async function listBlogs() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    include: {
      topics: {
        include: {
          topic: {
            select: { id: true, name: true, slug: true },
          },
        },
      },
    },
  });

  return posts.map(mapBlogPost);
}

export async function getBlogBySlug(slug: string) {
  const post = await prisma.blogPost.findFirst({
    where: { slug, published: true },
    include: {
      topics: {
        include: {
          topic: {
            select: { id: true, name: true, slug: true },
          },
        },
      },
    },
  });

  if (!post) {
    throw new AppError(404, "BLOG_NOT_FOUND", `Blog post "${slug}" was not found`);
  }

  return mapBlogPost(post);
}
