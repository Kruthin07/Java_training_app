function UserRow({ user, onEdit, onDelete }) {

    const handleDelete = () => {
        if (window.confirm(`Delete ${user.name}?`)) {
            onDelete(user.id);
        }
    };

    return (
        <tr>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.age}</td>

            <td>
                <button
                    className="edit-btn"
                    onClick={() => onEdit(user)}
                >
                    ✏ Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={handleDelete}
                >
                    🗑 Delete
                </button>
            </td>
        </tr>
    );
}

export default UserRow;