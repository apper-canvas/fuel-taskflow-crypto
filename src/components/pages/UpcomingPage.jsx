import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { toast } from "react-toastify";
import { format, isToday, isTomorrow, isThisWeek, parseISO } from "date-fns";
import TaskQuickAdd from "@/components/molecules/TaskQuickAdd";
import TaskList from "@/components/organisms/TaskList";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";
import taskService from "@/services/api/taskService";
import ApperIcon from "@/components/ApperIcon";

const UpcomingPage = () => {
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
      const data = await taskService.getUpcoming();
      setTasks(data);
    } catch (err) {
      setError(err.message || "Failed to load upcoming tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const newTask = await taskService.create({
        ...taskData,
        dueDate: format(tomorrow, "yyyy-MM-dd"),
      });
      setTasks((prev) => [...prev, newTask].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)));
      toast.success("Task added to upcoming!");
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

  const groupTasksByDate = () => {
    const groups = {
      tomorrow: [],
      thisWeek: [],
      later: [],
    };

    tasks.forEach((task) => {
      const date = parseISO(task.dueDate);
      if (isTomorrow(date)) {
        groups.tomorrow.push(task);
      } else if (isThisWeek(date)) {
        groups.thisWeek.push(task);
      } else {
        groups.later.push(task);
      }
    });

    return groups;
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadTasks} />;

  const groupedTasks = groupTasksByDate();

  return (
    <div className="h-full flex flex-col">
      <TaskQuickAdd onAdd={handleAddTask} categories={categories} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <ApperIcon name="Clock" className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-gray-900">Upcoming</h2>
            </div>
            <p className="text-gray-600">
              {tasks.filter((t) => !t.completed).length} upcoming tasks
            </p>
          </div>

          {tasks.length === 0 ? (
            <Empty
              icon="Clock"
              title="No upcoming tasks"
              message="Add tasks with future due dates to see them here"
            />
          ) : (
            <div className="space-y-8">
              {groupedTasks.tomorrow.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <ApperIcon name="Calendar" size={20} className="text-primary" />
                    Tomorrow
                  </h3>
                  <TaskList
                    tasks={groupedTasks.tomorrow}
                    categories={categories}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                  />
                </div>
              )}

              {groupedTasks.thisWeek.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <ApperIcon name="CalendarDays" size={20} className="text-secondary" />
                    This Week
                  </h3>
                  <TaskList
                    tasks={groupedTasks.thisWeek}
                    categories={categories}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                  />
                </div>
              )}

              {groupedTasks.later.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <ApperIcon name="CalendarRange" size={20} className="text-accent" />
                    Later
                  </h3>
                  <TaskList
                    tasks={groupedTasks.later}
                    categories={categories}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpcomingPage;