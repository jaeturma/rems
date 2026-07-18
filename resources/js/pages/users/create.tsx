import { Head } from '@inertiajs/react';
import {
    create,
    index,
    store,
} from '@/actions/App/Http/Controllers/UserController';
import { UserForm } from '@/components/user-form';

type Props = {
    offices: { id: number; name: string; acronym: string }[];
    roles: { value: string; label: string }[];
};
export default function CreateUser({ offices, roles }: Props) {
    return (
        <>
            <Head title="Create user" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold">Create user</h1>
                    <p className="text-sm text-muted-foreground">
                        Create an account and assign its office and primary
                        role.
                    </p>
                </div>
                <UserForm
                    action={store.form()}
                    offices={offices}
                    roles={roles}
                />
            </div>
        </>
    );
}
CreateUser.layout = {
    breadcrumbs: [
        { title: 'Users', href: index() },
        { title: 'Create', href: create() },
    ],
};
