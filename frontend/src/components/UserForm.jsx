import { useState, useEffect } from "react";

function UserForm({ onSubmit, editingUser, clearEdit }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");

    useEffect(() => {
        if (editingUser) {
            setName(editingUser.name);
            setEmail(editingUser.email);
            setAge(editingUser.age);
        } else {
            setName("");
            setEmail("");
            setAge("");
        }
    }, [editingUser]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const user = {
            name,
            email,
            age: Number(age)
        };

        onSubmit(user);

        setName("");
        setEmail("");
        setAge("");

        if (clearEdit) {
            clearEdit();
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
            />

            <button type="submit">
                {editingUser ? "Update User" : "Add User"}
            </button>

            {editingUser && (
                <button type="button" className="cancel-btn" onClick={clearEdit}>
                    Cancel
                </button>
            )}
        </form>
    );
}

export default UserForm;