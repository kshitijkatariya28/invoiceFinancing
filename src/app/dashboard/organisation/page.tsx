'use client';

import { useEffect, useState } from 'react';
import { OrganisationOut } from '@/schemas/organisation';
import { OrganisationService } from '@/services/organisation.service';
import Link from 'next/link';

export default function OrganisationListPage() {
  const [organisations, setOrganisations] = useState<OrganisationOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrganisations = async () => {
      try {
        const data = await OrganisationService.listOrganisations();
        setOrganisations(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch organisations');
      } finally {
        setLoading(false);
      }
    };

    fetchOrganisations();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Organisations</h1>
        <Link
          href="/dashboard/organisations/create"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + New Organisation
        </Link>
      </div>

      {loading && <p className="text-gray-500">Loading organisations...</p>}
      {error && (
        <p className="text-red-500 mb-4">
          Error: {error}
        </p>
      )}

      {!loading && !error && organisations.length === 0 && (
        <p className="text-gray-600">No organisations found.</p>
      )}

      {!loading && !error && organisations.length > 0 && (
        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-100 text-left text-sm font-semibold">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Registration #</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-800">
              {organisations.map((org) => (
                <tr key={org.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{org.name}</td>
                  <td className="px-4 py-3">{org.country || '-'}</td>
                  <td className="px-4 py-3">{org.registration_number || '-'}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        org.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {org.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/dashboard/organisations/${org.id}/edit`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
