import { useState } from "react";
import { motion } from "framer-motion";
import Checkbox from "@/components/atoms/Checkbox";
import Badge from "@/components/atoms/Badge";
import CategoryBadge from "@/components/molecules/CategoryBadge";
import ApperIcon from "@/components/ApperIcon";
import { format } from "date-fns";

const TaskCard = ({ task, category, onToggle, onEdit, onDelete }) => {
  const [isHovered, setIsHovered] = useState(false);

  const priorityConfig = {
    low: { color: "#3B82F6", icon: "ArrowDown" },
    medium: { color: "#F59E0B", icon: "Minus" },
    high: { color: "#EF4444", icon: "ArrowUp" },
  };

  const priority = priorityConfig[task.priority] || priorityConfig.medium;

  const isOverdue =
    task.dueDate &&
    !task.completed &&
    new Date(task.dueDate) < new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative bg-white rounded-lg border border-gray-200 transition-all duration-200 hover:shadow-md ${
        task.completed ? "opacity-60" : ""
      }`}
      style={{
        borderLeftWidth: "4px",
        borderLeftColor: priority.color,
      }}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">
            <Checkbox
              checked={task.completed}
              onChange={onToggle}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3
                className={`text-base font-semibold text-gray-900 ${
                  task.completed ? "line-through" : ""
                }`}
              >
                {task.title}
              </h3>
              {isHovered && (
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={onEdit}
                    className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                    title="Edit task"
                  >
                    <ApperIcon name="Pencil" size={16} className="text-gray-600" />
                  </button>
                  <button
                    onClick={onDelete}
                    className="p-1.5 hover:bg-red-50 rounded transition-colors"
                    title="Delete task"
                  >
                    <ApperIcon name="Trash2" size={16} className="text-red-600" />
                  </button>
                </div>
              )}
            </div>

            {task.description && (
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {task.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {category && <CategoryBadge category={category} />}

              <div className="flex items-center gap-1 text-xs font-medium" style={{ color: priority.color }}>
                <ApperIcon name={priority.icon} size={12} />
                <span className="capitalize">{task.priority}</span>
              </div>

              {task.dueDate && (
                <Badge variant={isOverdue ? "danger" : "default"}>
                  <ApperIcon name="Calendar" size={12} className="mr-1" />
                  {format(new Date(task.dueDate), "MMM d")}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;