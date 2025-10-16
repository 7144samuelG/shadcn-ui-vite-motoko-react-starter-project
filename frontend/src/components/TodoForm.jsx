import { useState } from "react";
import { Plus } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { toast } from "sonner"

import { useAddTodo } from "../use-queries";
const TodoForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const addToDo = useAddTodo();
  const generateuniqueCodes = () => {
    const length = 10;

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let result = "";
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (title.trim()) {
      const id = generateuniqueCodes();
      await addToDo.mutateAsync({
        id, title, description
      });

      toast.success('new task added');
      setTitle("");
      setDescription("");
    }
  };

  return (
    <Card className="p-6 shadow-[var(--shadow-card)] border-border/50 bg-card">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="title" className="text-sm font-medium text-foreground">
            Title
          </label>
          <Input
            id="title"
            placeholder="Enter todo title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-input bg-background focus-visible:ring-primary"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="text-sm font-medium text-foreground">
            Description
          </label>
          <Textarea
            id="description"
            placeholder="Enter todo description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border-input bg-background focus-visible:ring-primary min-h-[100px] resize-none"
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Todo
        </Button>
      </form>
    </Card>
  );
};

export default TodoForm;
