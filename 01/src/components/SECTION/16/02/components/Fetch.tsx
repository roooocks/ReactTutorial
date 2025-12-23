import { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  views: number;
};

const Fetch = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then(res => {
        console.log(res);
        return res.json();
      }).then(data => setPosts(data));
  }, []);

  return (
    <>
      <h3>Fetch</h3>
      <ul>
        {posts.map(post =>
          <li key={post.id}>
            {post.title}
          </li>
        )}
      </ul>
    </>
  );
};

export default Fetch;