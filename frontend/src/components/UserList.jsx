import UserRow from "./UserRow";

function UserList({ users, onEdit, onDelete }) {

    return (
        <table>
            <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Actions</th>
            </tr>
            </thead>

            <tbody>
            {users.length === 0 ? (
                <tr>
                    <td colSpan="5">
                        No Users Found
                    </td>
                </tr>
            ) : (
                users.map((user) => (
                    <UserRow
                        key={user.id}
                        user={user}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))
            )}
            </tbody>
        </table>
    );
}

export default UserList;