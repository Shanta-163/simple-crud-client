import React from 'react';

const userEditPage = async({params}) => {
    const {userId} = await params;
    const user = await getUserById(userId);
    console.log("editing user",user);
    return (
        <div>
            <h2>User Editing:</h2>
            
        </div>
    );
};

export default userEditPage;