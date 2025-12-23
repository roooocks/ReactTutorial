const Recipe = ({
  id,
  name,
  ingredients,
  handleRemoveRecipe
}: {
  id: string;
  name: string;
  ingredients: string[];
  handleRemoveRecipe: (id: string) => void;
}) => {
  return (
    <>
      <h2 style={{ marginBottom: '0' }}>{name}</h2>
      <ul style={{ margin: '0' }}>
        {ingredients.map((ingredients) => (
          <li key={ingredients}>
            {ingredients}
          </li>
        ))}
      </ul>
      <button onClick={() => handleRemoveRecipe(id)}>
        삭제
      </button>
    </>
  );
};

export default Recipe;