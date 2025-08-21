const CarItemOne = (props) => {
  console.log(props.data, "--props");
  return (
    <>
      <li>{props.data}</li>
    </>
  );
};

export default CarItemOne;
