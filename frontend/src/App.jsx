import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const USERS_PER_PAGE = 5;

import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import ChatWindow from "./components/ChatWindow";
import ChatForm from "./components/ChatForm";

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} from "./services/userServices";

function App() {

    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [chatMessages, setChatMessages] = useState([]);
    const [chatLoading, setChatLoading] = useState(false);

    const loadUsers = async () => {
        const response = await getUsers();
        setUsers(response.data);
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleSubmit = async (user) => {

        if (editingUser) {
            await updateUser(editingUser.id, user);
        } else {
            await createUser(user);
        }

        setEditingUser(null);
        loadUsers();
    };

    const handleDelete = async (id) => {
        await deleteUser(id);
        loadUsers();
    };

    const clearEdit = () => {
        setEditingUser(null);
    };

    const handleSendMessage = async (message) => {
        setChatMessages((current) => [...current, { type: "user", message }]);
        setChatLoading(true);

        try {
            const response = await axios.post("http://localhost:8094/api/chat", { message });
            setChatMessages((current) => [...current, { type: "ai", message: response.data.reply }]);
        } catch (error) {
            setChatMessages((current) => [...current, { type: "ai", message: "Sorry, I couldn't reach the chatbot service right now." }]);
        } finally {
            setChatLoading(false);
        }
    };

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / USERS_PER_PAGE));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * USERS_PER_PAGE;
    const paginatedUsers = filteredUsers.slice(startIndex, startIndex + USERS_PER_PAGE);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    return (
        <div className="container">
            <div className="page-header">
                <h1>🚀 User Management Dashboard</h1>
                <p>Add, edit, and manage your users with a cleaner, modern interface.</p>
            </div>

            <div className="app-grid">
                <section className="dashboard-panel">
                    <UserForm
                        onSubmit={handleSubmit}
                        editingUser={editingUser}
                        clearEdit={clearEdit}
                    />

                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Search by name"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <UserList
                        users={paginatedUsers}
                        onEdit={setEditingUser}
                        onDelete={handleDelete}
                    />

                    {filteredUsers.length > USERS_PER_PAGE && (
                        <div className="pagination">
                            <button
                                disabled={safePage === 1}
                                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                            >
                                Previous
                            </button>
                            <span>Page {safePage} of {totalPages}</span>
                            <button
                                disabled={safePage === totalPages}
                                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </section>

                <aside className="chat-panel">
                    <div className="chat-panel-header">
                        <h2>🤖 AI Assistant</h2>
                        <p>Ask about your app, Spring Boot, or Java concepts.</p>
                    </div>
                    <ChatWindow messages={chatMessages} loading={chatLoading} />
                    <ChatForm onSendMessage={handleSendMessage} loading={chatLoading} />
                </aside>
            </div>
        </div>
    );
}

export default App;