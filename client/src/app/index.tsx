import "./App.css";
import { AppProvider } from "@/app/provider";
import { Router } from "@/app/router";

function App() {
  return (
    <>
      <AppProvider >
        <Router />
      </AppProvider>
    </>
  );
}

export default App;
