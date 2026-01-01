import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { toast } from "react-toastify";
import TaskQuickAdd from "@/components/molecules/TaskQuickAdd";
import SearchBar from "@/components/molecules/SearchBar";
import TaskList from "@/components/organisms/TaskList";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";
import taskService from "@/services/api/taskService";
import ApperIcon from "@/components/ApperIcon";

const HomePage = () => {
  const { categories, refreshCounts } = useOutletContext();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [tasks, searchQuery, filterStatus]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await taskService.getAll();
      setTasks(data.sort((a, b) => a.order - b.order));
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...tasks];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    switch (filterStatus) {
      case "active":
        filtered = filtered.filter((task) => !task.completed);
        break;
      case "completed":
        filtered = filtered.filter((task) => task.completed);
        break;
      default:
        break;
    }

    setFilteredTasks(filtered);
  };

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await taskService.create(taskData);
      setTasks((prev) => [newTask, ...prev]);
      toast.success("Task added successfully!");
      refreshCounts();
    } catch (err) {
      toast.error("Failed to add task");
    }
  };

  const handleUpdateTask = async (id, updateData) => {
    try {
      const updated = await taskService.update(id, updateData);
      if (updated) {
        setTasks((prev) =>
          prev.map((task) => (task.Id === id ? updated : task))
        );
        if (updateData.completed !== undefined) {
          toast.success(
            updateData.completed ? "Task completed! 🎉" : "Task reopened"
          );
        } else {
          toast.success("Task updated successfully");
        }
        refreshCounts();
      }
    } catch (err) {
      toast.error("Failed to update task");
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await taskService.delete(id);
      setTasks((prev) => prev.filter((task) => task.Id !== id));
      toast.success("Task deleted successfully");
      refreshCounts();
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadTasks} />;

  return (
    <div className="h-full flex flex-col">
      <TaskQuickAdd onAdd={handleAddTask} categories={categories} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">All Tasks</h2>
            <p className="text-gray-600">
              {tasks.filter((t) => !t.completed).length} active tasks
            </p>
          </div>

          <div className="mb-6 space-y-4">
            <SearchBar
              onSearch={setSearchQuery}
              placeholder="Search tasks..."
            />

            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filterStatus === "all"
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus("active")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filterStatus === "active"
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilterStatus("completed")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filterStatus === "completed"
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Completed
              </button>
            </div>
          </div>

          {filteredTasks.length === 0 && searchQuery ? (
            <Empty
              icon="Search"
              title="No tasks found"
              message={`No tasks match "${searchQuery}"`}
            />
          ) : (
            <TaskList
              tasks={filteredTasks}
              categories={categories}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;