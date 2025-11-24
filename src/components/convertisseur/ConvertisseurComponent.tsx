import { useState } from "react";
import {
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonText,
  IonCard,
  IonCardContent
} from "@ionic/react";
import "./ConvertisseurComponent.css";

export default function ConvertisseurComponent() {
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState("arToEur");
  const [result, setResult] = useState("");

  const EURO_RATE = 5000; // exemple : 1€ = 5000 Ar

  const convert = () => {
    const value = parseFloat(amount);

    if (isNaN(value)) {
      setResult("❗ Veuillez entrer un nombre valide");
      return;
    }

    let converted = 0;

    if (mode === "arToEur") {
      converted = value / EURO_RATE;
      setResult(`${value} Ar = ${converted.toFixed(2)} €`);
    } else {
      converted = value * EURO_RATE;
      setResult(`${value} € = ${converted.toFixed(0)} Ar`);
    }
  };

  return (
    <IonContent className="ion-padding convert-container">

      <IonCard>
        <IonCardContent>
          <h2 className="title">Convertisseur de devises</h2>

          {/* Montant */}
          <IonItem>
            <IonLabel position="stacked">Montant</IonLabel>
            <IonInput
              type="number"
              value={amount}
              className="number"
              onIonChange={(e) => setAmount(e.detail.value!)}
            />
          </IonItem>

          {/* Sens de conversion */}
          <IonItem>
            <IonLabel>Conversion</IonLabel>
            <IonSelect
              value={mode}
              onIonChange={(e) => setMode(e.detail.value)}
            >
              <IonSelectOption value="arToEur">Ariary → Euro</IonSelectOption>
              <IonSelectOption value="eurToAr">Euro → Ariary</IonSelectOption>
            </IonSelect>
          </IonItem>

          {/* Bouton */}
          <IonButton expand="block" onClick={convert} className="btn-convert">
            Convertir
          </IonButton>

          {/* Résultat */}
          {result && (
            <IonText>
              <p className="result">{result}</p>
            </IonText>
          )}
        </IonCardContent>
      </IonCard>
    </IonContent>
  );
}
