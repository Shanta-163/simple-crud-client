export const getUsers = async()=>{
     "use cache";
    const res = await fetch('http://localhost:5000/users');
    const data = await res.json();
    return data;
}

export const getUserById =async(userId)=>{
   'use cache'
    const res = await fetch(`http://localhost:5000/users/${userId}`)
    const data = await res.json();
    return data;
}