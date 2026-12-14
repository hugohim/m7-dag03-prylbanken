// Steg 2 · useState: komponentens minne. Ändras state ritar React om komponenten.
// UPPGIFT: Gör en räknare.
//   - const [antal, setAntal] = useState(0);
//   - <p> med texten "Antal dagar: " och antal
//   - tre knappar: Plus (antal + 1), Minus (antal - 1, avstängd när antal är 0) och Nollställ (tillbaka till 0)

import { useState } from "react"

//   - Tips: onClick={() => setAntal(antal + 1)}
export default function Raknare() {
    const [antal, setAntal] = useState(0)
    return <><p>Antal dagar: {antal}</p>
    <button onClick={c => setAntal(antal + 1)}> Plus </button>
    <button disabled={antal === 0} onClick={() => setAntal(antal - 1)}> Minus </button>
    <button onClick={() => setAntal(0)}> Nollställ </button>
    </>
}
