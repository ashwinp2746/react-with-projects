import { createContext, useCallback, useReducer } from "react";

export const PostListContext = createContext({
  postList: [],
  addPost: () => {},
  addInitialPosts: () => {},
  deletePost: () => {},
});

const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (item) => item.id !== action.payload.postId,
    );
  } else if (action.type === "ADD_POST") {
    newPostList = [...currPostList, action.payload];
  } else if (action.type === "ADD_INITIAL_POSTS") {
    newPostList = action.payload.posts;
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    const addAction = {
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: postTitle,
        body: postBody,
        reactions: reactions,
        userId: userId,
        tags: tags,
      },
    };

    dispatchPostList(addAction);
  };

  const addInitialPosts = (posts) => {
    const addPostsAction = {
      type: "ADD_INITIAL_POSTS",
      payload: {
        posts,
      },
    };

    dispatchPostList(addPostsAction);
  };

  const deletePost = useCallback((postId) => {
    const deleteAction = {
      type: "DELETE_POST",
      payload: {
        postId,
      },
    };

    dispatchPostList(deleteAction);
  } , [dispatchPostList]);

  //if arr is pass as props then it can use useMemo for expensive calucations
  // const arr = [5,4,6,7,2,1];
  // const sortArr = useMemo(() => arr.sort() , [arr])

  return (
    <PostListContext.Provider
      value={{
        postList,
        addPost,
        deletePost,
        addInitialPosts,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

export default PostListProvider;
