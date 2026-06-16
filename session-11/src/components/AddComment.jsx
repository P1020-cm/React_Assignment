import { useState } from "react";
import axios from "axios";

function AddComment() {
  const [username, setUsername] =
    useState("");

  const [comment, setComment] =
    useState("");

  const [response, setResponse] =
    useState(null);

  const submitComment = async (
    e
  ) => {
    e.preventDefault();

    try {
      const res =
        await axios.post(
          "https://jsonplaceholder.typicode.com/comments",
          {
            username,
            comment,
          }
        );

      setResponse(res.data);

      setUsername("");
      setComment("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h2>💬 Add Comment</h2>

      <form
        onSubmit={
          submitComment
        }
      >
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
        />

        <textarea
          placeholder="Comment"
          value={comment}
          onChange={(e) =>
            setComment(
              e.target.value
            )
          }
        />

        <button className="btn">
          Submit Comment
        </button>
      </form>

      {response && (
        <div className="response-box">
          <h4>
            API Response
          </h4>

          <p>
            Username:
            {
              response.username
            }
          </p>

          <p>
            Comment:
            {
              response.comment
            }
          </p>

          <p>
            ID:
            {response.id}
          </p>
        </div>
      )}
    </div>
  );
}

export default AddComment;