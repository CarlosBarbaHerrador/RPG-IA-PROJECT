import { useGameState } from "./src/hooks/useGameState";
import { IntroScreen } from "./src/components/screens/IntroScreen";
import { RaceSelect } from "./src/components/screens/RaceSelect";
import { ClassSelect } from "./src/components/screens/ClassSelect";
import { MagicSchoolSelect } from "./src/components/screens/MagicSchoolSelect";
import { SlannMagicSelect } from "./src/components/screens/SlannMagicSelect";
import { RitualSelect } from "./src/components/screens/RitualSelect";
import { NameScreen } from "./src/components/screens/NameScreen";
import { CustomCreate } from "./src/components/screens/CustomCreate";
import { GameScreen } from "./src/components/screens/GameScreen";

export default function App() {
  const game = useGameState();

  switch (game.phase) {
    case "intro":       return <IntroScreen game={game} />;
    case "race":        return <RaceSelect game={game} />;
    case "class":       return <ClassSelect game={game} />;
    case "magicschool": return <MagicSchoolSelect game={game} />;
    case "slannmagic":  return <SlannMagicSelect game={game} />;
    case "ritual":      return <RitualSelect game={game} />;
    case "name":        return <NameScreen game={game} />;
    case "custom":      return <CustomCreate game={game} />;
    case "game":        return <GameScreen game={game} />;
    default:            return <IntroScreen game={game} />;
  }
}
