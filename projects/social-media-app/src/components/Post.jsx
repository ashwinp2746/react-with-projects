import { useContext } from "react";
import { FaDeleteLeft } from "react-icons/fa6";
import { PostListContext } from "../store/posts-list-store";

const Post = ({ post }) => {

  const {deletePost} = useContext(PostListContext)

  return (
    <>
      <div className="card post-card" style={{ width: "30rem" }}>
        <img src="..." className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            onClick={() => deletePost(post.id)}>
              <FaDeleteLeft />
              <span className="visually-hidden">unread messages</span>
            </span>
          </h5>
          <p className="card-text">{post.body}</p>
          {post.tags.map((tag,index) => (
            <span className="badge text-bg-primary hashtag" key={index}>{tag}</span>
          ))}
          <div className="alert alert-success reaction" role="alert">
            This post is reacted by {post.reactions} people
          </div>
        </div>
      </div>
    </>
  );
};

export default Post;
