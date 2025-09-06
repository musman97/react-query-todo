import { queryClient } from "@/core/react-query";
import { RootNavigator } from "@/navigation";
import { QueryClientProvider } from "@tanstack/react-query";

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <RootNavigator />
        </QueryClientProvider>
    );
}
