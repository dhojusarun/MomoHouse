function Button({ color, hight, width, onClick, children }) {
  const colors = {
    green: "#0C6967",
    black: "black",
    blue: "#2abbe8",
    yellow: "#f57224",
  };
  return (
    <>
      <button
        onClick={onClick}
        style={{ backgroundColor: colors[color], height: hight, width: width }}
        className="    flex  justify-center  items-center p-4 gap-x-2 hover:outline-1 hover:outline-red-400  rounded-4xl   text-white"
      >
        {children}
      </button>
    </>
  );
}

export default Button;
