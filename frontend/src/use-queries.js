import { useMutation,useQuery,useQueryClient } from '@tanstack/react-query';
import { backend } from "declarations/backend";

export const  useAddTodo=()=>{
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({id, title, description }) => {
      console.log("Adding todo...");
      const response = await backend.addTodo(id,title, description);
      return response;
    },
    onSuccess: () => {
      console.log("Todo added successfully!");
      queryClient.invalidateQueries({ queryKey: ['getToDos'] });
    },
    onError: (error) => {
      console.error("Failed to add todo:", error);
    },
  });

  return mutation;
}
export function useGetAllTodos() {
   
    return useQuery({
        queryKey: ['getToDos'],
        queryFn: async () => {
           
            return await backend.listTodos();
        },
        refetchInterval: 5000,
    });
}
export function useClearAllTodos() {
   
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async () => {
      await backend.clearAllTodos();
    },
    onSuccess: () => {
      console.log("Todos cleared successfully!");
      queryClient.invalidateQueries({ queryKey: ['getToDos'] });
    },
    onError: (error) => {
      console.error("Failed to clear todos:", error);
    },
  });

  return mutation;
}
export const  useDeleteToDo=()=>{
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async ( id ) => {
      console.log("deleting todo...");
      const response = await backend.deleteTodo(id);
      return response;
    },
    onSuccess: () => {
      console.log("Todo deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ['getToDos'] });
    },
    onError: (error) => {
      console.error("Failed to delete todo:", error);
    },
  });

  return mutation;
}



