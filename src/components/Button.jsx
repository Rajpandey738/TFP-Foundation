import React from "react";

const Button = ({ btnname, btnstyle = "btn1", onClick }) => {
  const baseStyle =
    "text-[13px] font-bold px-7 py-2.5 rounded-[50px] cursor-pointer border transition-all duration-200";

  const styles = {
    btn1: `${baseStyle} bg-blue-700 border-blur-700 text-white hover:bg-transparent hover:text-blue-700 transition-all duration-200`,
    btn2: `${baseStyle} text-blue-700 border-transparent hover:border-blue-700 transition-all duration-200`,
    btn3: `${baseStyle} text-white border border-white hover:bg-white hover:text-blue-700 transition-all duration-200`,
  };
  return (
    <button className={styles[btnstyle]} onClick={onClick}>
      {btnname}
    </button>
  );
};

export default Button;
