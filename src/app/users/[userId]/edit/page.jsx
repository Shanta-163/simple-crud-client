import { getUserById } from '@/app/lib/data';
import React, { Suspense } from 'react';
import {
  Button,
  Form,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  useOverlayState,
} from "@heroui/react";
import { updateUser } from '@/app/lib/actions';

const UserEditContent= async({params}) => {
    const {userId} = await params;
    const user = await getUserById(userId);
    console.log(user);
    const updatedUserWrapper=async(formData)=>{
        'use server'
        return updateUser(userId,formData)
    }
    return (
        <div>
            <h2>Editing User:{user.name}</h2>
            <div className='w-1/2 mx-auto'>
             <Form action={updatedUserWrapper} className="flex flex-col gap-4" id="contact-form" >
                              <TextField className="w-full" name="name" defaultValue={user?.name} type="text" variant="secondary">
                                <Label>Name</Label>
                                <Input placeholder="Enter your name" />
                              </TextField>
                              <TextField className="w-full" name="email" defaultValue={user?.email} type="email" variant="secondary">
                                <Label>Email</Label>
                                <Input placeholder="Enter your email" />
                              </TextField>
                              <TextField className="w-full" name="role" defaultValue={user?.role} type="tel" variant="secondary">
                                <Label>Role</Label>
                                <Input placeholder="Enter  User Role" />
                              </TextField>
                              <div className='flex'>
                                  <Button slot="close" variant="secondary">
                Cancel
              </Button>
              <Button form="contact-form" type="submit">
                Update User
              </Button>
                              </div>
                            </Form>
            </div>
        </div>
    );
}
    
const UserEditPage= ({params}) => {
    return(
    <Suspense fallback={<p>Loading....</p>}>
    <UserEditContent params={params}/>
     </Suspense>)
    
};

export default UserEditPage;