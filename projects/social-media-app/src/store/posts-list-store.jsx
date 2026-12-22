import { createContext , useReducer } from "react";

export const PostListContext = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const postListReducer = (currPostList , action) => {
    let newPostList = currPostList;
    if(action.type === 'DELETE_POST'){
        newPostList = currPostList.filter((item) => item.id !== action.payload.postId)
    } else if(action.type === 'ADD_POST'){
        newPostList = [
            ...currPostList,
            action.payload
        ]
    }
    return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, DEFAULT_POST_LIST);

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    const addAction = {
        type:"ADD_POST",
        payload: {
          id:Date.now(),
          title:postTitle,
          body:postBody,
          reactions:reactions,
          userId:userId,
          tags:tags  
        }
    }

    dispatchPostList(addAction)
  };

  const deletePost = (postId) => {
    const deleteAction = {
        type: "DELETE_POST",
        payload :{
            postId
        }
    }

    dispatchPostList(deleteAction)
  }

  return (
    <PostListContext.Provider
      value={{
        postList,
        addPost,
        deletePost
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Going to Mumbai",
    body: "I am Going to Mumbai on my vacations",
    reactions: 2,
    userId: "user-9",
    tags: ["vacation", "Mumbai", "Enjoying"],
  },
  {
    id: "2",
    title: "cheese pizza",
    body: "tasty pizza",
    reactions: 3,
    userId: "user-12",
    tags: ["pizza" , "tasty"],
  },
];

export default PostListProvider;
