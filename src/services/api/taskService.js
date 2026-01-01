import tasksData from "@/services/mockData/tasks.json";

let tasks = [...tasksData];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const taskService = {
  getAll: async () => {
    await delay(300);
    return [...tasks];
  },

  getById: async (id) => {
    await delay(200);
    const task = tasks.find((t) => t.Id === parseInt(id));
    return task ? { ...task } : null;
  },

  getByCategory: async (categoryId) => {
    await delay(300);
    return tasks.filter((t) => t.category === categoryId).map((t) => ({ ...t }));
  },

  getToday: async () => {
    await delay(300);
    const today = new Date().toISOString().split("T")[0];
    return tasks.filter((t) => t.dueDate === today).map((t) => ({ ...t }));
  },

  getUpcoming: async () => {
    await delay(300);
    const today = new Date();
    return tasks
      .filter((t) => {
        if (!t.dueDate) return false;
        const dueDate = new Date(t.dueDate);
        return dueDate > today;
      })
      .map((t) => ({ ...t }))
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  },

  create: async (taskData) => {
    await delay(200);
    const maxId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.Id)) : 0;
    const newTask = {
      Id: maxId + 1,
      title: taskData.title,
      description: taskData.description || "",
      category: taskData.category || "personal",
      priority: taskData.priority || "medium",
      dueDate: taskData.dueDate || null,
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
      order: tasks.length,
    };
    tasks.push(newTask);
    return { ...newTask };
  },

  update: async (id, updateData) => {
    await delay(200);
    const index = tasks.findIndex((t) => t.Id === parseInt(id));
    if (index === -1) return null;
    
    tasks[index] = {
      ...tasks[index],
      ...updateData,
    };
    return { ...tasks[index] };
  },

  toggleComplete: async (id) => {
    await delay(200);
    const index = tasks.findIndex((t) => t.Id === parseInt(id));
    if (index === -1) return null;
    
    tasks[index] = {
      ...tasks[index],
      completed: !tasks[index].completed,
      completedAt: !tasks[index].completed ? new Date().toISOString() : null,
    };
    return { ...tasks[index] };
  },

  delete: async (id) => {
    await delay(200);
    const index = tasks.findIndex((t) => t.Id === parseInt(id));
    if (index === -1) return false;
    
    tasks.splice(index, 1);
    return true;
  },

  reorder: async (taskId, newOrder) => {
    await delay(200);
    const taskIndex = tasks.findIndex((t) => t.Id === parseInt(taskId));
    if (taskIndex === -1) return false;
    
    const task = tasks[taskIndex];
    const oldOrder = task.order;
    
    if (oldOrder < newOrder) {
      tasks.forEach((t) => {
        if (t.order > oldOrder && t.order <= newOrder) {
          t.order--;
        }
      });
    } else {
      tasks.forEach((t) => {
        if (t.order >= newOrder && t.order < oldOrder) {
          t.order++;
        }
      });
    }
    
    task.order = newOrder;
    return true;
  },

  search: async (query) => {
    await delay(300);
    const lowerQuery = query.toLowerCase();
    return tasks
      .filter(
        (t) =>
          t.title.toLowerCase().includes(lowerQuery) ||
          t.description.toLowerCase().includes(lowerQuery)
      )
      .map((t) => ({ ...t }));
  },
};

export default taskService;