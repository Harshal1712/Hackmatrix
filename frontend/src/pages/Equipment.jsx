import { useEffect, useState } from "react";
import API from "../api/api";

function Equipment() {
  const [equipment, setEquipment] = useState([]);

  useEffect(() => {
    API.get("/equipment").then((res) => setEquipment(res.data));
  }, []);

  const bookNow = async (item) => {
    const user = JSON.parse(localStorage.getItem("user"));

    await API.post("/bookings", {
      equipmentName: item.name,
      userEmail: user?.email || "demo@user.com"
    });

    alert("Booking successful");
  };

  return (
    <div className="min-h-screen p-6 bg-green-50">
      <h1 className="text-3xl font-bold mb-4">Available Equipment</h1>

      {equipment.map((item) => (
        <div key={item._id} className="bg-white p-4 mb-3 rounded shadow">
          <h2 className="font-bold">{item.name}</h2>
          <p>₹{item.pricePerDay} / day</p>
          <p>{item.location}</p>

          <button
            onClick={() => bookNow(item)}
            className="mt-2 bg-green-600 text-white px-3 py-1 rounded"
          >
            Book Now
          </button>
        </div>
      ))}
    </div>
  );
}

export default Equipment;
