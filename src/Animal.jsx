function Animal(props) {
    return (
      <div className="animal-card">
        <h2>{props.name}</h2>
  
        <div className="button-group">
          <button onClick={() => props.updateHeadline(props.name)}>
            Focus
          </button>
  
          <button onClick={() => props.deleteAnimal(props.name)}>
            Delete
          </button>
        </div>
      </div>
    );
  }
  
  export default Animal;