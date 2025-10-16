import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Trash2 } from "lucide-react";
import { useDeleteToDo } from "../use-queries";
import { toast } from "sonner"

const TodoItem = ({ id, title, description }) => {
  const deleteToDo = useDeleteToDo();
  const handleDelete = async () => {
    try {
      await deleteToDo.mutateAsync(id.toString());
      toast.success('Task deleted');
    } catch (error) {
      console.log(error)
      toast.error('Failed to delete task', error);
    }
  }
  return (
    <Card className="p-5 shadow-[var(--shadow-card)] border-border/50 bg-card hover:shadow-[var(--shadow-elegant)] transition-all duration-300 animate-enter">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-1">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors flex-shrink-0"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};

export default TodoItem;
