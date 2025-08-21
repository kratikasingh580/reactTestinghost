import CarItem from "./components/CarItem";
import CarItemOne from "./components/carItemOne";
import CarItemTwo from "./components/carItemTwo";
import MainHeading from "./components/MainHeading";
import NoRecord from "./components/NoRecord";

function App() {
  const carItem = [];
  const bikeList = ["splendor", "apache", "R15"];
  const lunchList = ["rajma",]

  // const carItem = ["BMW", "Defender", "Fortuner", "Safari"];
  return (
    <container>
      <div className="main-heading">
        <MainHeading vehicleType="Car" />
      </div>

      {carItem.length > 0 ? (
        <ul>
          <carItem data={carItem} />
        </ul>
      ) : (
        <NoRecord messageType="Car" />
      )}
      <MainHeading vehicleType="Bike" />
      {bikeList.length > 0 ? (
        <ul>
          <carItem data={bikeList} />
        </ul>
      ) : (
        <NoRecord messageType="Bike" />
      )}

      <MainHeading vehicleType="lunch" />
      {bikeList.length > 0 ? (
        <ul>
          <carItem data={bikeList} />
        </ul>
      ) : (
        <NoRecord messageType="lunch" />
      )}



    </container>

  );
}

export default App
