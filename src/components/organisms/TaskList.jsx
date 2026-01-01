import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import TaskCard from "@/components/organisms/TaskCard";
import TaskEditModal from "@/components/organisms/TaskEditModal";
import Empty from "@/components/ui/Empty";

const TaskList = ({ tasks, categories, onUpdate, onDelete }) => {
  const [editingTask, setEditingTask] = useState(null);

  const handleToggle = async (task) => {
    await onUpdate(task.Id, { completed: !task.completed });
  };

  const getCategoryForTask = (task) => {
    return categories.find((c) => c.name.toLowerCase() === task.category);
  };

  if (tasks.length === 0) {
    return <Empty />;
  }

  return (
    <>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <TaskCard
              key={task.Id}
              task={task}
              category={getCategoryForTask(task)}
              onToggle={() => handleToggle(task)}
              onEdit={() => setEditingTask(task)}
              onDelete={() => onDelete(task.Id)}
            />
          ))}
        </AnimatePresence>
      </div>

      {editingTask && (
        <TaskEditModal
          task={editingTask}
          categories={categories}
          onClose={() => setEditingTask(null)}
          onSave={(updatedData) => {
            onUpdate(editingTask.Id, updatedData);
            setEditingTask(null);
          }}
        />
      )}
    </>
  );
};

export default TaskList;