//Routing
import { Toaster } from "react-hot-toast";
import { AppRoutes } from "./routes";

const App = () => {
  return (
    <div>
      <AppRoutes />
      <Toaster />
    </div>
  );
};

export default App;
