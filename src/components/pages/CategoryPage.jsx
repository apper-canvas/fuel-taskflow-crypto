import { useState, useEffect } from "react";
import { useParams, useOutletContext } from "react-router-dom";
import { toast } from "react-toastify";
import TaskQuickAdd from "@/components/molecules/TaskQuickAdd";
import TaskList from "@/components/organisms/TaskList";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";
import taskService from "@/services/api/taskService";
import ApperIcon from "@/components/ApperIcon";

const CategoryPage = () => {
  const { categoryId } = useParams();
  const { categories, refreshCounts } = useOutletContext();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const category = categories.find((c) => c.name.toLowerCase() === categoryId);

  useEffect(() => {
    if (categoryId) {
      loadTasks();
    }
  }, [categoryId]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await taskService.getByCategory(categoryId);
      setTasks(data.sort((a, b) => a.order - b.order));
    } catch (err) {
      setError(err.message || "Failed to load category tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await taskService.create({
        ...taskData,
        category: categoryId,
      });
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
        if (updated.category !== categoryId) {
          setTasks((prev) => prev.filter((task) => task.Id !== id));
          toast.success("Task moved to another category");
        } else {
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
  if (!category) {
    return <ErrorView message="Category not found" />;
  }

  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="h-full flex flex-col">
      <TaskQuickAdd onAdd={handleAddTask} categories={categories} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${category.color}20` }}
              >
                <ApperIcon
                  name={category.icon}
                  className="w-6 h-6"
                  style={{ color: category.color }}
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {category.name}
              </h2>
            </div>
            <div className="mt-4 flex gap-4">
              <div
                className="px-4 py-2 rounded-lg"
                style={{
                  backgroundColor: `${category.color}20`,
                  color: category.color,
                }}
              >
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
              icon={category.icon}
              title={`No ${category.name.toLowerCase()} tasks yet`}
              message={`Add your first ${category.name.toLowerCase()} task above`}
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

export default CategoryPage;