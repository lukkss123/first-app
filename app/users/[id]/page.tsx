import Link from 'next/link';
import { User } from '../../../types/profile';
import { notFound } from 'next/navigation';

async function getUser(id: string): Promise<User> {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    const data: User = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch user');
  }
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function UserPage({ params }: PageProps) {
  const { id } = await params;
  let user: User | null = null;
  let error: string | null = null;

  try {
    user = await getUser(id);
  } catch (err) {
    error = err instanceof Error ? err.message : 'An error occurred';
  }

  if (error || !user) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Link href="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
          ← Back to Users
        </Link>
        <div className="max-w-2xl mx-auto bg-white border border-gray-300 rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold mb-6 text-center">{user.name}</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">Personal Information</h2>
              <div className="space-y-2">
                <p><strong className="text-gray-600">ID:</strong> {user.id}</p>
                <p><strong className="text-gray-600">Name:</strong> {user.name}</p>
                <p><strong className="text-gray-600">Username:</strong> {user.username}</p>
                <p><strong className="text-gray-600">Email:</strong> <a href={`mailto:${user.email}`} className="text-blue-600 hover:text-blue-800">{user.email}</a></p>
                <p><strong className="text-gray-600">Phone:</strong> {user.phone}</p>
                <p><strong className="text-gray-600">Website:</strong> <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">{user.website}</a></p>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">Address</h2>
              <div className="space-y-2">
                <p><strong className="text-gray-600">Street:</strong> {user.address.street}</p>
                <p><strong className="text-gray-600">Suite:</strong> {user.address.suite}</p>
                <p><strong className="text-gray-600">City:</strong> {user.address.city}</p>
                <p><strong className="text-gray-600">Zipcode:</strong> {user.address.zipcode}</p>
                <p><strong className="text-gray-600">Coordinates:</strong> {user.address.geo.lat}, {user.address.geo.lng}</p>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Company</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p><strong className="text-gray-600">Name:</strong> {user.company.name}</p>
              <p><strong className="text-gray-600">Catch Phrase:</strong> {user.company.catchPhrase}</p>
              <p><strong className="text-gray-600">BS:</strong> {user.company.bs}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}