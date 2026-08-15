import React, {useState} from 'react';
import logo from './logo.svg';
import { predictSolubility } from "./api";
import './App.css';


function App() {
  const [smiles, setSmiles] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    setResult(null);

    try {
      const data = await predictSolubility(smiles);
      setResult(data.prediction);
    } catch (err) {
      alert("Error calling backend");
    }

    setLoading(false);
  };

  return (
    <div style={{
      justifyContent: 'center',
      alignItems: 'center',
      padding: "10px",
    }}>
      <h1 style={{textAlign: "center", marginBottom: "30px"}}>
        Solubility Predictor
      </h1>

      <div style={{
        alignItems: 'center',
        justifyContent: 'center',
        display: 'flex',
      }}>
        <label htmlFor="smiles-input">SMILES string: </label>
        <input
          id="smiles-input"
          value={smiles}
          onChange={(e) => setSmiles(e.target.value)}
          type="text"
          placeholder="Enter molecule SMILES"
          style={{ padding: "8px", width: "500px" }}
        />

        <button
          onClick={handlePredict}
          disabled={loading}
          style={{ marginLeft: "20px", padding: "10px 20px" }}>
          {loading ? "Predicting..." : "Predict"}
        </button>
      </div>

      <div style={{
        marginTop: "100px",
        alignItems: 'center',
        justifyContent: 'center',
        display: 'flex',
      }}>
        {result !== null && (
        <h2>
          Predicted solubility: {result.toFixed(3)}
        </h2>
        )}
      </div>

    </div>
  );
}

export default App;
