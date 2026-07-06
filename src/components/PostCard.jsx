export default function PostCard({ post, onUpdate, onDelete }) {
  return (
    <div className="post-card">
      <h3>{post.title}</h3>
      <p>{post.body}</p>

      <button onClick={() => onUpdate(post)}>Update</button>
      <button className="delete" onClick={() => onDelete(post.id)}>Delete</button>
    </div>
  );
}
