import React from 'react';
import dollarImg from "../../assets/dollar.png"

const Navbar = ({coins}) => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm container mx-auto">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="flex-none">
    <button className="font-bold text-xl flex justify-between items-center gap-2">
        {coins} Coins
      <img src={dollarImg} alt="" />
    </button>
  </div>
</div>
        </div>
    );
};

export default Navbar;