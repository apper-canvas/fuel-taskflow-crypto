import { forwardRef } from "react";
import { cn } from "@/utils/cn";
import ApperIcon from "@/components/ApperIcon";

const priorities = [
  { value: "low", label: "Low", color: "text-blue-500", icon: "ArrowDown" },
  { value: "medium", label: "Medium", color: "text-amber-500", icon: "Minus" },
  { value: "high", label: "High", color: "text-red-500", icon: "ArrowUp" },
];

const PrioritySelector = forwardRef(
  ({ value, onChange, className }, ref) => {
    return (
      <div ref={ref} className={cn("flex gap-2", className)}>
        {priorities.map((priority) => (
          <button
            key={priority.value}
            type="button"
            onClick={() => onChange(priority.value)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md border-2 text-sm font-medium transition-all duration-200",
              value === priority.value
                ? "border-current bg-current/5"
                : "border-gray-200 hover:border-gray-300",
              priority.color
            )}
          >
            <ApperIcon name={priority.icon} size={14} />
            {priority.label}
          </button>
        ))}
      </div>
    );
  }
);

PrioritySelector.displayName = "PrioritySelector";

export default PrioritySelector;