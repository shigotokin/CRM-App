export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500">Manage your workspace</p>
      </div>

      <div className="max-w-lg space-y-6">
        {/* Organization */}
        <div className="bg-white rounded-xl border p-5 space-y-3">
          <h2 className="font-semibold text-gray-800">Organization</h2>
          <div className="space-y-2">
            <label className="text-sm text-gray-600">Name</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" defaultValue="My Company" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-600">Slug</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" defaultValue="my-company" />
          </div>
          <button className="bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-indigo-700 transition-colors">
            Save Changes
          </button>
        </div>

        {/* Team */}
        <div className="bg-white rounded-xl border p-5 space-y-3">
          <h2 className="font-semibold text-gray-800">Team Members</h2>
          {[
            { name: "Eko Prasetyo",  role: "Admin",   email: "eko@company.com"  },
            { name: "Rina Sari",     role: "Sales",   email: "rina@company.com" },
          ].map((m) => (
            <div key={m.email} className="flex items-center justify-between py-2 border-b last:border-0">
              <div>
                <p className="text-sm font-medium">{m.name}</p>
                <p className="text-xs text-gray-400">{m.email}</p>
              </div>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{m.role}</span>
            </div>
          ))}
          <button className="text-sm text-indigo-600 hover:underline">+ Invite member</button>
        </div>

        {/* Plan */}
        <div className="bg-white rounded-xl border p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Current Plan</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-indigo-600">FREE</p>
              <p className="text-xs text-gray-400">Up to 500 contacts · 1 pipeline</p>
            </div>
            <button className="bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-indigo-700 transition-colors">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
