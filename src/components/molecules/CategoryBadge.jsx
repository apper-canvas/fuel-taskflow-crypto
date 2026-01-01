import ApperIcon from "@/components/ApperIcon";

const CategoryBadge = ({ category, showIcon = true }) => {
  if (!category) return null;

  return (
    <div
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
      style={{
        backgroundColor: `${category.color}20`,
        color: category.color,
      }}
    >
      {showIcon && <ApperIcon name={category.icon} size={12} />}
      <span>{category.name}</span>
    </div>
  );
};

export default CategoryBadge;