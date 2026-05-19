import FeedForm from "../components/FeedForm";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-sm border border-gray-200 rounded-2xl overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 bg-white">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Admin Panel
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your real-time feed and system configurations.
            </p>
          </div>
          
          <div className="p-8">
            <FeedForm />
          </div>
        </div>
      </div>
    </main>
  );
}