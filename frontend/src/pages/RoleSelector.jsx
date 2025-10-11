export default function RoleSelector({ onSelectRole }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50">
      <div className="bg-white p-8 rounded-xl shadow-md text-center w-full max-w-md">
        <h2 className="text-3xl font-semibold text-blue-700 mb-6">
          Welcome to FinFlow 💳
        </h2>
        <p className="text-gray-600 mb-6">
          Please choose how you want to log in:
        </p>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => onSelectRole("user")}
            className="bg-blue-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition"
          >
            👤 Continue as User
          </button>

          <button
            onClick={() => onSelectRole("admin")}
            className="bg-gray-800 text-white py-3 rounded-lg text-lg font-medium hover:bg-black transition"
          >
            🧑‍💼 Continue as Admin
          </button>
        </div>
      </div>
    </div>
  );
}
