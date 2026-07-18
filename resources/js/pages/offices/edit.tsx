import { Head } from '@inertiajs/react';
import {
    edit,
    index,
    update,
} from '@/actions/App/Http/Controllers/OfficeController';
import { OfficeForm } from '@/components/office-form';
import type { OfficeData } from '@/components/office-form';

type ParentOffice = Pick<OfficeData, 'id' | 'name' | 'acronym'>;

export default function EditOffice({
    office,
    parentOffices,
}: {
    office: OfficeData;
    parentOffices: ParentOffice[];
}) {
    return (
        <>
            <Head title={`Edit ${office.name}`} />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold">Edit office</h1>
                    <p className="text-sm text-muted-foreground">
                        Update office details and status.
                    </p>
                </div>
                <OfficeForm
                    action={update.form(office.id)}
                    office={office}
                    parentOffices={parentOffices}
                />
            </div>
        </>
    );
}

EditOffice.layout = {
    breadcrumbs: [
        { title: 'Offices', href: index() },
        { title: 'Edit', href: edit(1) },
    ],
};
