import { useContext } from "react";
import NotificationContext from "../context/NotificationContext";

function NotificationDemo() {
  const {
    notifications,
    setNotifications,
  } = useContext(NotificationContext);

  return (
    <div className="card">
      <h2>💬 WhatsApp Notifications</h2>

      <h3>
        Unread Messages:
        {notifications}
      </h3>

      <button
        className="btn"
        onClick={() =>
          setNotifications(
            notifications + 1
          )
        }
      >
        New Message
      </button>

      <button
        className="btn danger"
        onClick={() =>
          setNotifications(0)
        }
      >
        Clear
      </button>
    </div>
  );
}

export default NotificationDemo;