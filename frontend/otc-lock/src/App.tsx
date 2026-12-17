import { LocalPactProvider } from "use-pact"
import { UnlockCard } from "./UnlockCard"
import { CHAIN, ENDPOINT, NETWORK} from "./lib/constants"

function App() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-muted ">
        <LocalPactProvider endPoint={ENDPOINT} defaultChain={CHAIN} network={NETWORK} >
          <UnlockCard />
        </LocalPactProvider>

    </div>
  )
}

export default App