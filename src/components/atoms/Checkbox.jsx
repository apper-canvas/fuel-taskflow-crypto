import { forwardRef } from "react";
import { cn } from "@/utils/cn";
import ApperIcon from "@/components/ApperIcon";

const Checkbox = forwardRef(
  ({ className, checked, onChange, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={onChange}
        className={cn(
          "w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary",
          checked
            ? "bg-green-500 border-green-500"
            : "bg-white border-gray-300 hover:border-primary",
          className
        )}
        {...props}
      >
        {checked && (
          <ApperIcon name="Check" className="w-3.5 h-3.5 text-white" />
        )}
      </button>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;