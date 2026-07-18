import { Head } from '@inertiajs/react';
import {
    edit,
    index,
    update,
} from '@/actions/App/Http/Controllers/UserController';
import { UserForm } from '@/components/user-form';
import type { ManagedUser } from '@/components/user-form';

type Props = {
    managedUser: ManagedUser;
    offices: { id: number; name: string; acronym: string }[];
    roles: { value: string; label: string }[];
};
export default function EditUser({ managedUser, offices, roles }: Props) {
    return (
        <>
            <Head title={`Edit ${managedUser.name}`} />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold">Edit user</h1>
                    <p className="text-sm text-muted-foreground">
                        Update assignments, role, and account status.
                    </p>
                </div>
                <UserForm
                    action={update.form(managedUser.id)}
                    managedUser={managedUser}
                    offices={offices}
                    roles={roles}
                />
            </div>
        </>
    );
}
EditUser.layout = {
    breadcrumbs: [
        { title: 'Users', href: index() },
        { title: 'Edit', href: edit(1) },
    ],
};
