import { useRef, useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");
  const [message, setMessage] =
    useState("");

  const messageRef = useRef();

  return (
    <div className="card">
      <h2>💬 Feedback Form</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <textarea
        ref={messageRef}
        placeholder="Your Message"
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
      />

      <div className="btn-group">
        <button
          className="btn"
          onClick={() =>
            messageRef.current.focus()
          }
        >
          Focus Message
        </button>

        <button className="btn success">
          Submit Feedback
        </button>
      </div>
    </div>
  );
}

export default FeedbackForm;