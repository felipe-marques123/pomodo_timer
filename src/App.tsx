import { MessagesContainer } from "./components/MessagesContainer";
import { TaskConstextProvider } from "./contexts/TaskContext/TaskContextProvider";
import { MainRouter } from "./routers/MainRouter";

import "./styles/global.css";
import "./styles/theme.css";

export function App() {
  return (
    <TaskConstextProvider>
      <MessagesContainer>
        <MainRouter />
      </MessagesContainer>
    </TaskConstextProvider>
  );
}
