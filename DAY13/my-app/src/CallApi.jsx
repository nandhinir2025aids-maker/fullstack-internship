 import { useState } from "react";

function CallApi() {
  const [title, setTitle] = useState("");
  const [userId, setUserId] = useState(1);
  const [body, setBody] = useState("");
  const [data, setData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        userId: Number(userId),
        body: body,
      }),
    });

    const result = await response.json();
    setData(result);
  };

  return (
    <div>
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>User ID:</label>
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Body:</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">Submit</button>
      </form>

      {data && (
        <div>
          <h3>Response from API</h3>
          <p><b>Title:</b> {data.title}</p>
          <p><b>Body:</b> {data.body}</p>
          <p><b>User ID:</b> {data.userId}</p>
          <p><b>Post ID:</b> {data.id}</p>
        </div>
      )}
    </div>
  );
}

export default CallApi;