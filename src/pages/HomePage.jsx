import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FolderPlus, Trash2, HeartPulse } from "lucide-react";
import axios from "axios";
import { toast } from "react-hot-toast";

const HomePage = () => {
  const [patients, setPatients] = useState([]);

  // Fetch data when page loads
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get("http://localhost:5001/api/patients");
      setPatients(response.data);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/patients/${id}`);
      setPatients(patients.filter(p => p._id !== id)); // Remove from screen
      toast.success("Record deleted");
    } catch (error) {
      toast.error("Error deleting record");
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8 text-primary">
        Antenatal Monitoring Dashboard
      </h1>

      {patients.length === 0 ? (
        <div className="flex flex-col items-center justify-center space-y-4 mt-20">
          <div className="bg-base-200 p-6 rounded-full">
            <FolderPlus className="w-16 h-16 text-gray-400" />
          </div>
          <p className="text-xl font-semibold text-gray-500">No records found</p>
          <Link to="/create" className="btn btn-primary">Add First Patient</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patients.map((patient) => (
            <div key={patient._id} className="card bg-base-100 shadow-xl border border-base-200 hover:shadow-2xl transition-all">
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <h2 className="card-title text-xl">{patient.name}</h2>
                  {/* Status Badge */}
                  <div className={`badge ${patient.status === 'Critical' ? 'badge-error' : 'badge-success'} gap-2`}>
                    {patient.status}
                  </div>
                </div>
                
                <div className="divider my-2"></div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <HeartPulse className="w-5 h-5 text-secondary" />
                    <span className="font-semibold">BP:</span> {patient.bloodPressure}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <HeartPulse className="w-5 h-5 text-error" />
                    <span className="font-semibold">Fetal HR:</span> {patient.heartRate} bpm
                  </div>
                </div>

                <div className="card-actions justify-end mt-4">
                  <button onClick={() => handleDelete(patient._id)} className="btn btn-ghost btn-sm text-error">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;