import { Head, Link } from '@inertiajs/react';
import {
    create,
    edit,
    index,
} from '@/actions/App/Http/Controllers/UserController';
import { Button } from '@/components/ui/button';
import type { ManagedUser } from '@/components/user-form';

type ListedUser = ManagedUser & {
    office: { id: number; name: string; acronym: string } | null;
};

export default function UserIndex({ users }: { users: ListedUser[] }) {
    return (
        <>
            <Head title="Users" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-semibold">Users</h1>
                        <p className="text-sm text-muted-foreground">
                            Assign offices, roles, and account access.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={create()}>Create user</Link>
                    </Button>
                </div>
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-muted/50">
                            <tr>
                                <th className="px-4 py-3 font-medium">User</th>
                                <th className="px-4 py-3 font-medium">
                                    Office
                                </th>
                                <th className="px-4 py-3 font-medium">Role</th>
                                <th className="px-4 py-3 font-medium">
                                    Status
                                </th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-4 py-3">
                                        <div className="font-medium">
                                            {user.name}
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            {user.email}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        {user.office
                                            ? `${user.office.name} (${user.office.acronym})`
                                            : 'Unassigned'}
                                    </td>
                                    <td className="px-4 py-3">
                                        {roleLabel(user.role)}
                                    </td>
                                    <td className="px-4 py-3">
                                        <Status active={user.is_active} />
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            asChild
                                        >
                                            <Link href={edit(user.id)}>
                                                Edit
                                            </Link>
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-4 py-10 text-center text-muted-foreground"
                                    >
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

function roleLabel(role: string | null) {
    return role
        ? role
              .split('_')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ')
        : 'Unassigned';
}
function Status({ active }: { active: boolean }) {
    return (
        <span
            className={
                active
                    ? 'rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-950 dark:text-green-200'
                    : 'rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground'
            }
        >
            {active ? 'Active' : 'Inactive'}
        </span>
    );
}
UserIndex.layout = { breadcrumbs: [{ title: 'Users', href: index() }] };
