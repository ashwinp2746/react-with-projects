import { createContext, useCallback, useReducer , useState , useEffect} from "react";

export const PostListContext = createContext({
  postList: [],
  fetching: false,
  addPost: () => {},
  deletePost: () => {},
});

const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (item) => item.id !== action.payload.postId,
    );
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currPostList];
  } else if (action.type === "ADD_INITIAL_POSTS") {
    newPostList = action.payload.posts;
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);
  const [fetching, setFetching] = useState(false);

  const addPost = (post) => {
    const addAction = {
      type: "ADD_POST",
      payload: post,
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

  const deletePost = useCallback(
    (postId) => {
      const deleteAction = {
        type: "DELETE_POST",
        payload: {
          postId,
        },
      };

      dispatchPostList(deleteAction);
    },
    [dispatchPostList],
  );

  useEffect(() => {
    setFetching(true);

    const controller = new AbortController();
    const signal = controller.signal;

    fetch("https://dummyjson.com/posts", { signal })
      .then((res) => res.json())
      .then((data) => {
        addInitialPosts(data.posts);
        setFetching(false);
      });

    return () => {
      controller.abort();
      // console.log("Cleaning Up Effect");
    };
  }, []);
  //if arr is pass as props then it can use useMemo for expensive calucations
  // const arr = [5,4,6,7,2,1];
  // const sortArr = useMemo(() => arr.sort() , [arr])

  return (
    <PostListContext.Provider
      value={{
        postList,
        fetching,
        addPost,
        deletePost,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

export default PostListProvider;
