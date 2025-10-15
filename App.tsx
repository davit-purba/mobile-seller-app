import StackNavigator from "./navigation/StackNavigator";
import { UserContext } from "./context/UserContext";

export default function App() {
  return (
    <UserContext>
      <StackNavigator />
    </UserContext>
  );
};
