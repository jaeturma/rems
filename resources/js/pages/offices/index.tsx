import { Head, Link } from '@inertiajs/react';
import {
    create,
    edit,
    index,
} from '@/actions/App/Http/Controllers/OfficeController';
import { Button } from '@/components/ui/button';

type Office = {
    id: number;
    name: string;
    acronym: string;
    is_active: boolean;
    parent: { id: number; name: string } | null;
};

export default function OfficeIndex({ offices }: { offices: Office[] }) {
    return (
        <>
            <Head title="Offices" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-semibold">Offices</h1>
                        <p className="text-sm text-muted-foreground">
                            Manage offices and their reporting structure.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={create()}>Create office</Link>
                    </Button>
                </div>
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-muted/50">
                            <tr>
                                <th className="px-4 py-3 font-medium">
                                    Office
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Acronym
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Parent office
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Status
                                </th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {offices.map((office) => (
                                <tr key={office.id}>
                                    <td className="px-4 py-3 font-medium">
                                        {office.name}
                                    </td>
                                    <td className="px-4 py-3">
                                        {office.acronym}
                                    </td>
                                    <td className="px-4 py-3">
                                        {office.parent?.name ?? '—'}
                                    </td>
                                    <td className="px-4 py-3">
                                        <Status active={office.is_active} />
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            asChild
                                        >
                                            <Link href={edit(office.id)}>
                                                Edit
                                            </Link>
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {offices.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-4 py-10 text-center text-muted-foreground"
                                    >
                                        No offices have been created.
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

OfficeIndex.layout = { breadcrumbs: [{ title: 'Offices', href: index() }] };
