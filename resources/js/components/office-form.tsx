import { Form, Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index } from '@/routes/offices';

export type OfficeData = {
    id: number;
    name: string;
    acronym: string;
    parent_id: number | null;
    is_active: boolean;
};

type ParentOffice = Pick<OfficeData, 'id' | 'name' | 'acronym'>;

export function OfficeForm({
    action,
    office,
    parentOffices,
}: {
    action: { action: string; method: 'post' | 'put' | 'patch' };
    office?: OfficeData;
    parentOffices: ParentOffice[];
}) {
    return (
        <Form {...action} className="grid max-w-2xl gap-6">
            {({ processing, errors }) => (
                <>
                    <Field label="Office name" error={errors.name}>
                        <Input
                            name="name"
                            defaultValue={office?.name}
                            required
                        />
                    </Field>

                    <Field label="Acronym" error={errors.acronym}>
                        <Input
                            name="acronym"
                            defaultValue={office?.acronym}
                            required
                            maxLength={30}
                        />
                    </Field>

                    <Field label="Parent office" error={errors.parent_id}>
                        <select
                            name="parent_id"
                            defaultValue={office?.parent_id ?? ''}
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <option value="">No parent office</option>
                            {parentOffices.map((parent) => (
                                <option key={parent.id} value={parent.id}>
                                    {parent.name} ({parent.acronym})
                                </option>
                            ))}
                        </select>
                    </Field>

                    <div className="grid gap-2">
                        <Label className="flex items-center gap-2">
                            <input type="hidden" name="is_active" value="0" />
                            <Checkbox
                                name="is_active"
                                value="1"
                                defaultChecked={office?.is_active ?? true}
                            />
                            Active office
                        </Label>
                        <InputError message={errors.is_active} />
                    </div>

                    <div className="flex gap-3">
                        <Button disabled={processing}>
                            {office ? 'Save changes' : 'Create office'}
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={index()}>Cancel</Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div className="grid gap-2">
            <Label>{label}</Label>
            {children}
            <InputError message={error} />
        </div>
    );
}
