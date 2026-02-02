import React from "react";

class ClassState extends React.Component {
  constructor(props){
    super(props);
    this.state = {
      error: false,
    };
  }

  render() {
    return (
      <div className="cs-container">
        <h2>Eliminar {this.props.name}</h2>
        <p>Por favor, escribe el codigo de seguridad.</p>
        {!!this.state.error && (
          <p>Error: el código es incorrecto</p>
        )}
        <div className="cs-element">
          <input placeholder="Código de seguridad" />
          <button
            onClick={() => {
              this.setState({error: !this.state.error})
            }}
          >Comprobar</button>
        </div>
      </div>
    );
  }
}

export { ClassState };
