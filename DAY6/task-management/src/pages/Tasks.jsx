import { useState, useEffect } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();

        const customTitles = [
          "Complete React Assignment",
          "Study Java Programming",
          "Prepare Data Science Notes",
          "Practice JavaScript Concepts",
          "Complete DBMS Lab Work",
          "Learn React Hooks",
          "Prepare for Technical Assessment",
          "Complete Python Practice",
          "Create Project Documentation",
          "Review Today's Lecture",
          "Practice DSA Problems",
          "Build a React Dashboard",
          "Learn API Integration",
          "Complete Mini Project",
          "Revise Computer Networks",
          "Prepare Presentation Slides",
          "Study Machine Learning",
          "Update GitHub Repository",
          "Complete Coding Exercises",
          "Review Weekly Progress",
        ];

        const updatedTasks = data.slice(0, 20).map((task, index) => ({
          ...task,
          title: customTitles[index],
        }));

        setTasks(updatedTasks);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        My Tasks
      </h1>

      <p className="text-gray-500 mb-6">
        View your tasks and track their status.
      </p>

      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
        <table className="w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-6 py-4 text-left">ID</th>
              <th className="px-6 py-4 text-left">Task Title</th>
              <th className="px-6 py-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="3" className="text-center py-10">
                  Loading tasks...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="3" className="text-center py-10 text-red-500">
                  {error}
                </td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr
                  key={task.id}
                  className="border-b border-gray-100 hover:bg-indigo-50 transition-colors"
                >
                  <td className="px-6 py-4 text-gray-500">{task.id}</td>

                  <td className="px-6 py-4 font-medium text-gray-700">
                    {task.title}
                  </td>

                  <td className="px-6 py-4">
                    {task.completed ? (
                      <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                        Completed
                      </span>
                    ) : (
                      <span className="inline-block rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Tasks;