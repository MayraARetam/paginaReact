import Boton from "./Boton";

const Filtros = ({filtro, setFiltro}) => {

  const handleClick = (Event) =>{
    
    setFiltro(Event.target.textContent);
  }
  return (
    <div className="mb-6 md:flex md:items-center md:justify-between">
      <h2 className="dark:text-neutral-50 text-center text-[2.125rem] font-bold mb-6 md:mb-0">Extensions List</h2>
      <div className="flex justify-between md:gap-4">
        <Boton active={filtro === 'All'} handleClick={handleClick}>All</Boton>
        <Boton active={filtro=== 'Active'} handleClick={handleClick}>Active</Boton>
        <Boton active={filtro=== 'Inactive'} handleClick={handleClick}>Inactive</Boton>
      </div>
    </div>
  )
}

export default Filtros
