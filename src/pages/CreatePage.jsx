import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const CreatePage = () => {
  const navigate = useNavigate();
  const [newRecord, setNewRecord] = useState({
    name: "",
    bloodPressure: "",
    heartRate: "",
  });

  const handleAdd = async () => {
    // Validation
    if(!newRecord.name || !newRecord.bloodPressure || !newRecord.heartRate) {
      return toast.error("Please fill in all fields");
    }

    try {
      // THE MAGIC: Sending data to your backend
      await axios.post("http://localhost:5001/api/patients", newRecord);
      
      toast.success("Vital signs recorded successfully!");
      navigate("/"); // Go back to home page
    } catch (error) {
      console.error(error);
      toast.error("Failed to save record.");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10">
      <div className="card w-full bg-base-100 shadow-xl border border-base-300">
        <div className="card-body">
          <h2 className="card-title text-2xl justify-center mb-4 text-primary">Add Vital Signs</h2>

          <div className="form-control w-full space-y-4">
            <input
              type="text"
              placeholder="Mother's Name"
              className="input input-bordered w-full"
              value={newRecord.name}
              onChange={(e) => setNewRecord({ ...newRecord, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Blood Pressure (e.g. 120/80)"
              className="input input-bordered w-full"
              value={newRecord.bloodPressure}
              onChange={(e) => setNewRecord({ ...newRecord, bloodPressure: e.target.value })}
            />
            <input
              type="number"
              placeholder="Fetal Heart Rate (bpm)"
              className="input input-bordered w-full"
              value={newRecord.heartRate}
              onChange={(e) => setNewRecord({ ...newRecord, heartRate: e.target.value })}
            />
            <button onClick={handleAdd} className="btn btn-primary w-full mt-4">
              Submit Record
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;