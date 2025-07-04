import { notFound } from 'next/navigation';
import OrganisationEditForm from '@/components/forms/organisation/OrganisationEditForm';
import { Metadata } from 'next';

interface Props {
  params: { orgId: string };
}

export const metadata: Metadata = {
  title: 'Edit Organisation | Dashboard',
  description: 'Edit an existing organisation',
};

export default function EditOrganisationPage({ params }: Props) {
  const { orgId } = params;

  if (!orgId) return notFound();

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Edit Organisation</h1>
      <OrganisationEditForm
        orgId={orgId}
        onSuccess={() => {
          // Optionally redirect or show a success message
          console.log('Organisation updated');
        }}
      />
    </div>
  );
}
