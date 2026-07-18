import { Head } from '@inertiajs/react';
import {
    create,
    index,
    store,
} from '@/actions/App/Http/Controllers/OfficeController';
import { OfficeForm } from '@/components/office-form';
import type { OfficeData } from '@/components/office-form';

type ParentOffice = Pick<OfficeData, 'id' | 'name' | 'acronym'>;

export default function CreateOffice({
    parentOffices,
}: {
    parentOffices: ParentOffice[];
}) {
    return (
        <>
            <Head title="Create office" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold">Create office</h1>
                    <p className="text-sm text-muted-foreground">
                        Add an office to the division structure.
                    </p>
                </div>
                <OfficeForm
                    action={store.form()}
                    parentOffices={parentOffices}
                />
            </div>
        </>
    );
}

CreateOffice.layout = {
    breadcrumbs: [
        { title: 'Offices', href: index() },
        { title: 'Create', href: create() },
    ],
};
