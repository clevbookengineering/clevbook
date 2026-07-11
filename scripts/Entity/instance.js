import { DataMap}  from "./Entity";
export const bioData = async () => {
  try {
    const dataEngine = DataMap("profiles.db");
  } catch (e) {
    console.warn("something went wrong!");
    console.warn(e.message);
  }
};
