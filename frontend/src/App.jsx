import { useState } from "react";
import Login from "./Login.jsx";
import Chat from "./Chat.jsx";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {user ? <Chat user={user} /> : <Login setUser={setUser} />}
    </div>
  );
}

export default App;