import ChatPage from "./pages/ChatPage";
import Authentication from "./pages/Authentication";
import { useAuth } from "./context/authContextValue";

function App() {
    const { user } = useAuth();

    return user ? <ChatPage /> : <Authentication />;
}

export default App;
