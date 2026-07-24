import { createContext, useContext, useEffect, useState } from "react";

export const ContextThemes = createContext();
export default function ThemesProvide({ children }) {
    const [theme, setTheme] = useState(
        localStorage.getItem("themes") || "light"
    );
    useEffect(() => {
        localStorage.setItem("themes", theme);
        document.body.className = theme;
    }, [theme]);

    return (
        <ContextThemes.Provider value={{ theme, setTheme }}>
            {children}
        </ContextThemes.Provider>
    )
}

export const useTheme = () => {
    return useContext(ContextThemes);
};