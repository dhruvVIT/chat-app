import { useEffect, useState } from "react";
import { connectSocket, getSocket } from "./socket";

export default function Chat({ user }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // 🔹 INIT
  useEffect(() => {
    connectSocket(user._id);
    fetchUsers();

    const socket = getSocket();

    socket.on("getOnlineUsers", setOnlineUsers);

    socket.on("newMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.disconnect();
  }, []);

  // 🔹 FETCH USERS
  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5001/api/users", {
      credentials: "include",
    });
    const data = await res.json();
    setUsers(data);
  };

  // 🔹 FETCH MESSAGES
  const fetchMessages = async (id) => {
    const res = await fetch(
      `http://localhost:5001/api/messages/${id}`,
      { credentials: "include" }
    );
    const data = await res.json();
    setMessages(data);
  };

  // 🔹 SELECT USER (IMPORTANT FIX)
  const handleSelectUser = (u) => {
    setSelectedUser(u);          // ✅ NEVER CHANGE THIS ELSEWHERE
    fetchMessages(u._id);
  };

  // 🔹 SEND MESSAGE
  const sendMessage = async () => {
    if (!text || !selectedUser) return;

    try {
      const res = await fetch(
        `http://localhost:5001/api/messages/${selectedUser._id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ text }),
        }
      );

      const newMsg = await res.json();

      // ✅ show instantly
      setMessages((prev) => [...prev, newMsg]);

      setText("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.container}>
      
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <h2>💬 Chatcraft</h2>
        <button onClick={() => window.location.reload()}>Logout</button>
      </div>

      <div style={styles.main}>
        
        {/* SIDEBAR */}
        <div style={styles.sidebar}>
          <h3>Contacts</h3>

          {users.map((u) => (
            <div
              key={u._id}
              onClick={() => handleSelectUser(u)}
              style={{
                ...styles.user,
                background:
                  selectedUser?._id === u._id ? "#1f2937" : "transparent",
              }}
            >
              <div style={styles.avatar}></div>

              <div>
                <div>{u.fullName || u.name}</div>

                <small
                  style={{
                    color: onlineUsers.includes(u._id)
                      ? "lightgreen"
                      : "gray",
                  }}
                >
                  {onlineUsers.includes(u._id)
                    ? "Online"
                    : "Offline"}
                </small>
              </div>
            </div>
          ))}
        </div>

        {/* CHAT AREA */}
        <div style={styles.chatArea}>
          {selectedUser ? (
            <>
              {/* HEADER */}
              <h3>
                Chat with{" "}
                {selectedUser.fullName || selectedUser.name}
              </h3>

              {/* MESSAGES */}
              <div style={styles.messages}>
                {messages.map((m) => {
                  const isMine =
                    m.senderId === user._id ||
                    m.senderId?._id === user._id;

                  return (
                    <div
                      key={m._id}
                      style={{
                        display: "flex",
                        justifyContent: isMine
                          ? "flex-end"
                          : "flex-start",
                        margin: "5px 0",
                      }}
                    >
                      <div
                        style={{
                          background: isMine
                            ? "#4f46e5"
                            : "#374151",
                          padding: "10px",
                          borderRadius: "12px",
                          maxWidth: "60%",
                        }}
                      >
                        {m.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* INPUT */}
              <div style={styles.inputBox}>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type message..."
                  style={styles.input}
                />
                <button onClick={sendMessage}>Send</button>
              </div>
            </>
          ) : (
            <div style={styles.welcome}>
              <h2>Welcome to Chatcraft!</h2>
              <p>Select a user to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#0f172a",
    color: "white",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    borderBottom: "1px solid #333",
  },
  main: {
    display: "flex",
    flex: 1,
  },
  sidebar: {
    width: "25%",
    borderRight: "1px solid #333",
    padding: "10px",
  },
  user: {
    display: "flex",
    gap: "10px",
    padding: "10px",
    cursor: "pointer",
    borderBottom: "1px solid #222",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#555",
  },
  chatArea: {
    width: "75%",
    padding: "10px",
    display: "flex",
    flexDirection: "column",
  },
  messages: {
    flex: 1,
    overflowY: "auto",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
  },
  welcome: {
    margin: "auto",
    textAlign: "center",
    color: "#aaa",
  },
};