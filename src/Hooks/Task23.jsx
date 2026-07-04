import React, { useState, useEffect } from "react";

function Pagination() {
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(
      `https://jsonplaceholder.typicode.com/posts?_limit=5&_page=${page}`
    )
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, [page]);

  return (
    <>
      {posts.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>

      <button onClick={() => setPage(page + 1)}>Next</button>
    </>
  );
}

export default Pagination;