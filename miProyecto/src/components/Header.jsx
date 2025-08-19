import logo from "../../public/assets/images/logo.svg";
import logoOscuro from "../../public/assets/images/logo-dark.svg";
import iconSun from "../../public/assets/images/icon-sun.svg";
import iconMoon from "../../public/assets/images/icon-moon.svg";
import { useState } from "react";

const Header = () => {
    const temaGuardado = JSON.stringify(localStorage.getItem('dark'));
    if(temaGuardado){
      document.documentElement.classList.add('dark')
    }
    const [esOscuro, setEsOscuro] = useState(JSON.parse(temaGuardado));
    const handleClick = () =>{
        const cambiarOscuro= document.documentElement.classList.toggle("dark");
        setEsOscuro(cambiarOscuro);
        localStorage.setItem('dark', setEsOscuro );
    }
  return (
    <div className="border-2 border-black bg-gray-50 dark:bg-blue-950 flex justify-between h-[66px] px-3 py-2 rounded-[10px] items-center mb-6">
      <img src={esOscuro ? logoOscuro : logo} alt="Logo" />
      <button onClick={handleClick} className="bg-gray-200 size-[50px] grid place-content-center rounded-lg cursor-pointer hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700">
        <img src={esOscuro? iconSun : iconMoon} alt="Icono Botón" />
      </button>
    </div>
  )
}

export default Header
