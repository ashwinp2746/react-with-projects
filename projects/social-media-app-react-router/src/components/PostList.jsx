import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostListContext } from "../store/posts-list-store";
import WelcomeMessage from "./WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";

const PostList = () => {
  const { postList , fetching} = useContext(PostListContext);

  return (
    <>
      {fetching && <LoadingSpinner />}
      {!fetching && postList.length === 0 ? (
        <WelcomeMessage />
      ) : (
        postList.map((item) => <Post key={item.id} post={item} />)
      )}
    </>
  );
};

export default PostList;
