import {createContext, useState, ReactNode, useContext} from "react";

const DirectionContext = createContext<{
    direction: "slide_from_right" | "slide_from_left";
    setDirection: (d: "slide_from_right" | "slide_from_left") => void;
}>({ direction: "slide_from_right", setDirection: () => {} });

function DirectionProvider({children}: {children: ReactNode}) {
    const [direction, setDirection] = useState<"slide_from_right" | "slide_from_left">("slide_from_right");
    return (
        <DirectionContext.Provider value={{ direction, setDirection }}>
            {children}
        </DirectionContext.Provider>
    );

}

export default DirectionProvider;
export const useDirection = () => useContext(DirectionContext);