import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import EntryPage from "./pages/EntryPage";
import LockPage from "./pages/LockPage";
import MainApp from "./pages/MainApp";

export default function App() {
  const [view, setView] = useState<"lock" | "entry" | "app">("lock");
  const [identifier, setIdentifier] = useState("");

  const handleEnter = (id: string) => {
    setIdentifier(id);
    setView("app");
  };

  return (
    <>
      {view === "lock" ? (
        <LockPage onUnlock={() => setView("entry")} />
      ) : view === "entry" ? (
        <EntryPage onEnter={handleEnter} />
      ) : (
        <MainApp identifier={identifier} onBack={() => setView("entry")} />
      )}
      <Toaster />
    </>
  );
}
