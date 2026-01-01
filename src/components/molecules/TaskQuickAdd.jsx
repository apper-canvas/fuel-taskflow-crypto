import { useState } from "react";
import Input from "@/components/atoms/Input";
import Button from "@/components/atoms/Button";
import ApperIcon from "@/components/ApperIcon";

const TaskQuickAdd = ({ onAdd, categories = [] }) => {
  const [title, setTitle] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("personal");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      category: selectedCategory,
    });

    setTitle("");
    setIsExpanded(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    } else if (e.key === "Escape") {
      setIsExpanded(false);
      setTitle("");
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onFocus={() => setIsExpanded(true)}
                onKeyDown={handleKeyDown}
                placeholder="Add a task... (Press Enter to save, Esc to cancel)"
                className="text-base"
              />
            </div>
            {isExpanded && (
              <Button type="submit" size="md" disabled={!title.trim()}>
                <ApperIcon name="Plus" size={18} className="mr-1" />
                Add
              </Button>
            )}
          </div>

          {isExpanded && (
            <div className="flex items-center gap-3 pl-1">
              <span className="text-sm font-medium text-gray-600">Category:</span>
              <div className="flex gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.Id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name.toLowerCase())}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200"
                    style={{
                      backgroundColor:
                        selectedCategory === cat.name.toLowerCase()
                          ? `${cat.color}20`
                          : "transparent",
                      color:
                        selectedCategory === cat.name.toLowerCase()
                          ? cat.color
                          : "#6B7280",
                      border:
                        selectedCategory === cat.name.toLowerCase()
                          ? `2px solid ${cat.color}`
                          : "2px solid #E5E7EB",
                    }}
                  >
                    <ApperIcon name={cat.icon} size={14} />
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default TaskQuickAdd;