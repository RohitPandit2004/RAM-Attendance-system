"use client";

import { useState, useEffect, type FormEvent } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export function TodoList({ storageKey }: { storageKey: string }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedTodos = localStorage.getItem(storageKey);
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
        console.error("Failed to parse todos from localStorage", error)
    }
  }, [storageKey]);

  const saveTodos = () => {
    try {
        localStorage.setItem(storageKey, JSON.stringify(todos));
        toast({
            title: "Tasks saved!",
            description: "Your to-do list has been saved successfully.",
        });
    } catch (error) {
        console.error("Failed to save todos to localStorage", error)
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not save your tasks.",
        });
    }
  };

  const addTodo = (e: FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        { id: Date.now(), text: newTodo, completed: false },
      ]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">To-Do List</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={addTodo} className="flex gap-2 mb-4">
          <Input
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new task..."
          />
          <Button type="submit" size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </form>
        <div className="space-y-2">
          {todos.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No tasks yet. Add one above!</p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center gap-2 rounded-md p-2 hover:bg-accent"
              >
                <Checkbox
                  id={`todo-${todo.id}`}
                  checked={todo.completed}
                  onCheckedChange={() => toggleTodo(todo.id)}
                />
                <label
                  htmlFor={`todo-${todo.id}`}
                  className={cn(
                    "flex-1 text-sm cursor-pointer",
                    todo.completed && "line-through text-muted-foreground"
                  )}
                >
                  {todo.text}
                </label>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => deleteTodo(todo.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        <Button onClick={saveTodos}>
            <Save className="mr-2 h-4 w-4" />
            Save Tasks
        </Button>
      </CardFooter>
    </Card>
  );
}
