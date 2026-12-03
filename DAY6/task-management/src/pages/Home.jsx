function Home() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-xl rounded-2xl bg-white p-10 text-center shadow-lg">
        <h1 className="mb-4 text-4xl font-bold text-indigo-600">
          Welcome to TaskFlow!
        </h1>

        <p className="text-lg text-gray-600">
          Manage your tasks efficiently and stay productive.
        </p>

        <div className="mt-6 rounded-xl bg-indigo-50 p-5">
          <p className="font-medium text-indigo-700">
            Stay organized. Complete your tasks. Achieve your goals.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;