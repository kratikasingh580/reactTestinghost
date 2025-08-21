const CarItem = (props) => {
  // const carItem = [];
  const carItem = ["BMW", "Defender", "Fortuner", "Safari"];
  return (
    <>
      {props.data.map((data, index) => {
        return <li key={index}>{data}</li>;
      })}
    </>
  );
};

export default CarItem;
