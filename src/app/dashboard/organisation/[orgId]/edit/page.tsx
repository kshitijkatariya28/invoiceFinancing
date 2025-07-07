import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import OrganisationEditForm from '@/components/forms/organisation/OrganisationEditForm';

export const metadata: Metadata = {
  title: 'Edit Organisation | Dashboard',
  description: 'Edit an existing organisation',
};

// type Props = {
//   params: Promise<{ id: string }>
//   searchParams: Promise<{ [key: string]: string | string[] | undefined }>
// }

type Props = {
  params: Promise<{orgId: string}>;
}

export default async function EditOrganisationPage({params}: Props){

  const { orgId } = await params;

  if (!orgId) return notFound();

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Edit Organisation</h1>
      <OrganisationEditForm
        orgId={orgId}
        onSuccess={() => {
          console.log('Organisation updated');
        }}
      />
    </div>
  );
}
