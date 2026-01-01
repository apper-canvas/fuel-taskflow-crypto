import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { toast } from "react-toastify";
import { format } from "date-fns";
import TaskQuickAdd from "@/components/molecules/TaskQuickAdd";
import TaskList from "@/components/organisms/TaskList";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";
import taskService from "@/services/api/taskService";
import ApperIcon from "@/components/ApperIcon";

const TodayPage = () => {
  const { categories, refreshCounts } = useOutletContext();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await taskService.getToday();
      setTasks(data.sort((a, b) => a.order - b.order));
    } catch (err) {
      setError(err.message || "Failed to load today's tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await taskService.create({
        ...taskData,
        dueDate: format(new Date(), "yyyy-MM-dd"),
      });
      setTasks((prev) => [newTask, ...prev]);
      toast.success("Task added to today!");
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

  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="h-full flex flex-col">
      <TaskQuickAdd onAdd={handleAddTask} categories={categories} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <ApperIcon name="Calendar" className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-gray-900">Today</h2>
            </div>
            <p className="text-gray-600">
              {format(new Date(), "EEEE, MMMM d, yyyy")}
            </p>
            <div className="mt-4 flex gap-4">
              <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg">
                <span className="text-sm font-medium">
                  {activeCount} active
                </span>
              </div>
              <div className="px-4 py-2 bg-green-50 text-green-600 rounded-lg">
                <span className="text-sm font-medium">
                  {completedCount} completed
                </span>
              </div>
            </div>
          </div>

          {tasks.length === 0 ? (
            <Empty
              icon="Calendar"
              title="No tasks for today"
              message="Add a task above to get started on your daily goals"
            />
          ) : (
            <TaskList
              tasks={tasks}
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

export default TodayPage;