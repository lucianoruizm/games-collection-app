import { GameDetails } from "./pages/GameDetails"
import { LandingPage } from "./pages/LandingPage"

const routes = [
    { path: "/", element: <LandingPage /> },
    { path: "/games/details/:gameId", element: <GameDetails /> },
]

export default routes