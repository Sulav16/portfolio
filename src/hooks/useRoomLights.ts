import { useCallback, useEffect, useState } from "react";

const KEY = "sulav-room-lights";

/**
 * Day / evening mode for the room.
 * Read from localStorage only inside an effect so SSR markup stays stable.
 */
export function useRoomLights() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "off") setOn(false);
    } catch {
      /* storage blocked — stay in daylight */
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("night", !on);
    try {
      localStorage.setItem(KEY, on ? "on" : "off");
    } catch {
      /* ignore */
    }
  }, [on]);

  const toggle = useCallback(() => setOn((prev) => !prev), []);

  return { on, toggle };
}
