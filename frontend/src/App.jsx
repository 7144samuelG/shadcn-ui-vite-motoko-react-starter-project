import "./globals.css"
import Todo from "./components/Todo";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from "./components/ui/sonner"
 
const queryClient = new QueryClient();

function App() {
  return(
   <QueryClientProvider client={queryClient}>
    <Todo/>
    <Toaster />
   </QueryClientProvider>
  )
};
export default App;