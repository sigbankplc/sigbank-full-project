import { createContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [dark, setDark] = useState(true);

    const toggle = () => setDark(!dark);

    return (
        <ThemeContext.Provider value={{ dark, toggle }}>
            <div className={dark ? "dark" : "light"}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
};
