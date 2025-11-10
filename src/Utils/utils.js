import moment from "moment";

export const customStyles = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: "#1A1A1A",
    borderColor: state.isFocused ? "#1A1A1A" : "#1A1A1A",
    boxShadow: "none",
    "&:hover": {
      borderColor: "#1A1A1A",
    },
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "#272626",
  }),
  option: (base, { isFocused, isSelected }) => ({
    ...base,
    backgroundColor: isSelected ? "#333333" : isFocused ? "#444444" : "#272626",
    color: isSelected ? "white" : "white",
    cursor: "pointer",
    ":active": {
      backgroundColor: isSelected ? "#333333" : "#444444",
    },
  }),
  singleValue: (base) => ({
    ...base,
    color: "white",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#B3B3B3",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "##B3B3B3",
    padding: "10px",
    "&:hover": { color: "##B3B3B3" },
  }),
  indicatorsContainer: (base) => ({
    ...base,
    color: "##B3B3B3",
    backgroundColor: "transparent",
    padding: "0",
  }),
  indicatorSeparator: (base) => ({
    display: "none",
  }),
  input: (base) => ({
    ...base,
    color: "white",
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: "#333333",
    borderRadius: "4px",
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: "white",
    fontWeight: 500,
  }),
  multiValueRemove: (base) => ({
    ...base,
    color: "#B3B3B3",
    ":hover": {
      backgroundColor: "#444444",
      color: "white",
    },
  }),
};

export const CATEGORY_OPTIONS = [
  { name: "Action", color: "bg-[#1A2930]" },
  { name: "Adventure", color: "bg-[#2C2039]" },
  { name: "Animation", color: "bg-[#22243F]" },
  { name: "Arthouse", color: "bg-[#201C39]" },
  { name: "Black Comedy", color: "bg-[#2C2039]" },
  { name: "Comedy", color: "bg-[#1a1d26]" },
  { name: "Crime", color: "bg-[#292534]" },
  { name: "Dance", color: "bg-[#1d1f26]" },
  { name: "Dark Comedy", color: "bg-[#2b2233]" },
  { name: "Documentary", color: "bg-[#1c1f26]" },
  { name: "Drama", color: "bg-[#26272c]" },
  { name: "Dystopian", color: "bg-[#1f1f1f]" },
  { name: "Educational", color: "bg-[#302738]" },
  { name: "Environmental", color: "bg-[#292534]" },
  { name: "Experimental", color: "bg-[#1a1d26]" },
  { name: "Fantasy", color: "bg-[#2b2233]" },
  { name: "Fashion", color: "bg-[#1d1f26]" },
  { name: "Feminist", color: "bg-[#1f1f1f]" },
  { name: "Film Noir", color: "bg-[#2b2233]" },
  { name: "Historical", color: "bg-[#302738]" },
  { name: "Horror", color: "bg-[#1c1f26]" },
  { name: "LGBTQ+", color: "bg-[#1a1d26]" },
  { name: "Mockumentary", color: "bg-[#26272c]" },
  { name: "Music", color: "bg-[#292534]" },
  { name: "Music Video", color: "bg-[#1d1f26]" },
  { name: "Musical", color: "bg-[#2b2233]" },
  { name: "Mystery", color: "bg-[#1f1f1f]" },
  { name: "Neo-Noir", color: "bg-[#302738]" },
  { name: "Parody", color: "bg-[#1a1d26]" },
  { name: "Political", color: "bg-[#292534]" },
  { name: "Psychological", color: "bg-[#1c1f26]" },
  { name: "Romance", color: "bg-[#2b2233]" },
  { name: "Satire", color: "bg-[#1d1f26]" },
  { name: "Science Fiction (Sci-Fi)", color: "bg-[#26272c]" },
  { name: "Silent Film", color: "bg-[#302738]" },
  { name: "Social Issues", color: "bg-[#1f1f1f]" },
  { name: "Sport", color: "bg-[#292534]" },
  { name: "Spy", color: "bg-[#1a1d26]" },
  { name: "Supernatural", color: "bg-[#2b2233]" },
  { name: "Suspense", color: "bg-[#1d1f26]" },
  { name: "Surreal", color: "bg-[#302738]" },
  { name: "Thriller", color: "bg-[#1c1f26]" },
  { name: "War", color: "bg-[#1a1d26]" },
  { name: "Western", color: "bg-[#26272c]" },
];

// export const formatDuration = (durationStr) => {
//   if (!durationStr) return "N/A";

//   const minutes = parseInt(durationStr.replace(/[^\d]/g, ""), 10);
//   if (isNaN(minutes)) return "N/A";

//   const hours = Math.floor(minutes / 60);
//   const remainingMinutes = minutes % 60;
//   return `${hours} h ${remainingMinutes} min`;
// };

export const formatDuration = (durationStr) => {
  if (!durationStr) return "N/A";

  const parts = durationStr.split(":").map(Number);

  let hours = 0,
    minutes = 0,
    seconds = 0;

  if (parts.length === 3) {
    [hours, minutes, seconds] = parts;
  } else if (parts.length === 2) {
    [minutes, seconds] = parts;
  } else {
    return "N/A";
  }

  if (hours > 0) {
    return `${hours}h ${minutes}min ${seconds}sec`;
  }

  return `${minutes}min ${seconds}sec`;
};

export const formatShortTime = (date) => {
  const now = moment();
  const diff = moment.duration(now.diff(date));

  if (diff.asSeconds() < 60) {
    return `${Math.floor(diff.asSeconds())}s`;
  } else if (diff.asMinutes() < 60) {
    return `${Math.floor(diff.asMinutes())}m`;
  } else if (diff.asHours() < 24) {
    return `${Math.floor(diff.asHours())}h`;
  } else {
    return `${Math.floor(diff.asDays())}d`;
  }
};

export const LIBRARY_ID = import.meta.env.VITE_BUNNY_LIBRARY_ID;
export const ACCESS_KEY = import.meta.env.VITE_BUNNY_KEY;
export const DASH_BUNNY_PULL_ZONE = import.meta.env.VITE_BUNNY_PULL_ZONE;

export const isInAppBrowser = () => {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || navigator.vendor || window.opera;
  return /Instagram|FBAN|FBAV|Messenger|Line|Snapchat|TikTok/i.test(ua);
};
