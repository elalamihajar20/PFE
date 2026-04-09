function Product(props) {
  return (
    <div>
      <img src={props.thumbnail} />
      <h3>{props.title}</h3>
      <p>{props.price}</p>
      <button>Ajouter au panier</button>
    </div>
  );
}

export default Product;