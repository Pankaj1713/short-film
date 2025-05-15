export const customStyles =  {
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
};
