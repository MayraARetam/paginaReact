

const Boton = ({children, textSmall, handleClick}) => {
  return (
    
      <button onClick={handleClick} className={`border border-b-gray-800 px-5 py-3 rounded-full hover:bg-gray-500 cursor-pointer hover:text-neutral-50 dark:text-gray-700 dark:bg-neutral-100 dark:hover:bg-red-600 text-[1.25rem]${textSmall ? `text-base` :`text[1.25rem]`}`}>{children}</button>
    
  )
}

export default Boton
