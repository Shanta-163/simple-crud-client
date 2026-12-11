import React, { Suspense } from 'react';
import { getUsers } from '../lib/data';
import UsersTable from '../components/UsersTable';
import { createUser, deleteUser } from '../lib/actions';
import AddUserModal from '../components/AddUserModal';
import userEditPage from '../../../page';

const usersPage = async() => {
    const users = await getUsers();
    return (
        <div>
            <div className="flex justify-between">
                <h2>user management:{users.length}</h2>
                <AddUserModal createUserAction={createUser}></AddUserModal>
            </div>
           
            <UsersTable users={users} deleteUserAction = {deleteUser}/>  
        </div>
    );
};

export default usersPage;