import { Button } from "./ui/button";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import { Trash2, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner"

import { useGetAllTodos ,useClearAllTodos} from "../use-queries";
const ToDo = () => {
  const { data: usertodos = [], isLoading } = useGetAllTodos();
  const clearTodo=useClearAllTodos();
  if (isLoading) {
    return (
      <div className="flex items-center h-screen w-full justify-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

const handleClearAllTasks=async()=>{

      await clearTodo.mutateAsync();
      toast.success('All tasks deleted');
    
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/30 py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 animate-fade-in">
          <div className="inline-block p-3 bg-gradient-to-r from-primary to-accent rounded-2xl shadow-[var(--shadow-elegant)] mb-2">
            <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Todo App
          </h1>
          <p className="text-muted-foreground">
            Organize your tasks beautifully
          </p>
        </div>

        {/* Add Todo Form */}
        <div className="animate-scale-in">
          <TodoForm />
        </div>

        {/* Todos List Header */}
        {usertodos.length > 0 && (
          <div className="flex items-center justify-between animate-fade-in">
            <h2 className="text-xl font-semibold text-foreground">
              Your Todos
            </h2>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleClearAllTasks}
              className="shadow-sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Clear All
            </Button>
          </div>
        )}

        {/* Todos List */}
        <div className="space-y-3">
          {usertodos.length === 0 ? (
            <div className="text-center py-16 animate-fade-in">
              <div className="inline-block p-4 bg-muted rounded-full mb-4">
                <CheckCircle2 className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">
                No todos yet
              </h3>
              <p className="text-sm text-muted-foreground">
                Add your first todo to get started!
              </p>
            </div>
          ) : (
            usertodos.map((todo) => (
              <TodoItem
                key={todo.id}
                id={todo.id}
                title={todo.title}
                description={todo.description}

              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ToDo;