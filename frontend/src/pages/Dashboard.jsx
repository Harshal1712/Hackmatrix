function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen p-6 bg-green-50">
      <h1 className="text-3xl font-bold mb-4">
        Welcome, {user?.name}
      </h1>
      <p>Role: {user?.role}</p>
      <a
        href="/equipment"
        className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        View Equipment
      </a>
    </div>
  );
}

export default Dashboard;
