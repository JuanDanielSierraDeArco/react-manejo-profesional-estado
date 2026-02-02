import React from "react";

function UseState({ name }) {
  const [error, setError] = React.useState(false);
  return (
    <div className="us-container">
      <h2>Eliminar {name}</h2>
      <p>Por favor, escribe el codigo de seguridad.</p>
      {!!error && <p>Error: El código es incorrecto</p>}
      <div className="us-element">
        <input placeholder="Código de seguridad" />
        <button
          onClick={() => {
            setError(!error);
          }}
        >
          Comprobar
        </button>
      </div>
    </div>
  );
}

export { UseState };
