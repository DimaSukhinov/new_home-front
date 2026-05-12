import {
  addToFavourites, checkIsFavourite, fetchBlogPostBySlug,
  fetchBlogPosts, fetchUserFavouritePosts, removeFromFavourites
} from "@/api/requests/BlogApi";
import {useUserStore} from "@/store/userStore";

export const useBlog = () => {
  const {userId} = useUserStore();

  const getPosts = async (section?: string) => {
    return await fetchBlogPosts(section);
  };

  const getPost = async (slug: string, userId?: number) => {
    return await fetchBlogPostBySlug(slug, userId);
  };

  const toggleFavourite = async (postId: number, isFavourite: boolean) => {
    if (userId) {
      if (isFavourite) {
        await removeFromFavourites(userId, postId);
      } else {
        await addToFavourites({userId, postId});
      }
      return !isFavourite;
    }
  };

  const isPostInFavourite = async (postId: number) => {
    if (userId) {
      return await checkIsFavourite(userId, postId);
    }
  };

  const getUserFavouritePosts = async () => {
    if (userId) {
      return await fetchUserFavouritePosts(userId);
    }
  };

  return {getPosts, getPost, toggleFavourite, isPostInFavourite, getUserFavouritePosts};
};
