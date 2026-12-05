
import { createPost, getFeed, likePost, unlikePost } from "../services/post.api";
import { useContext } from "react";
import { PostContext } from "../post.context";

export const usePost = () => {
    const context = useContext(PostContext);

    const { loading, setLoading, post, setPost, feed, setFeed } = context;

    const handleGetFeed = async () => {
        try {
            setLoading(true);

            const data = await getFeed();

            setFeed(data.posts); // Corrected: posts, not post

        } catch (error) {
            console.error("Error fetching feed:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePost = async (imageFile, caption) => {
        try {
            setLoading(true);

            const data = await createPost(imageFile, caption);

            setFeed((prevFeed) => [data.post, ...prevFeed]);

        } catch (error) {
            console.error("Error creating post:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLike = async (post) => {


        const data = await likePost(post);
        await handleGetFeed();

    }
    const handleUnlike = async (post) => {


        const data = await unlikePost(post);
        await handleGetFeed();

    }

    return { loading, feed, post, handleGetFeed, handleCreatePost, handleLike, handleUnlike };
};
