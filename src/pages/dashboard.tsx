import RequiredPermission from "../auth/RequiredPermission.tsx";


export const Dashboard = () => {
    return (
        <>
            <h4>Welcome to HOme Page</h4>
            <RequiredPermission permission="post:create">
                <button>Create Post</button>
            </RequiredPermission>

            Or multiple permissions:

            <RequiredPermission permission={["post:edit", "post:delete"]}>
                <button>Edit / Delete</button>
            </RequiredPermission>
        </>
    );
};
