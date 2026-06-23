import "./TodoCounter.css";

function TodoCounter({ completado, total }) {
  return (
    <h1 className="TodoCounter">
      Haz completado <span>{completado}</span> de <span>{total}</span> TODOS
    </h1>
  );
}

export { TodoCounter };
