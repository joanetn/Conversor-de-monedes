import { useState } from "react";
import './conversor.css'

function Conversor() {
    let [valor, setCount] = useState(0)

    const monedes = [
        { nom: "Euro", val: 1 },
        { nom: "Dolar", val: 1.16 },
        { nom: "Yuan", val: 8.23 },
        { nom: "Bolívares Venezolanos", val: 248.07 }
    ];

    const Fer_select = function (x) {
        return <option>{x.nom}</option>;
    };

    const Convertir = function () {
        let valor_input = document.getElementById("valor_input").value;
        let moneda_1 = document.getElementById("moneda_1").value;
        console.log(moneda_1);
        let moneda_2 = document.getElementById("moneda_2").value;

        let m1 = monedes.find(m => m.nom === moneda_1);
        console.log(m1);
        let m2 = monedes.find(m => m.nom === moneda_2);

        if (m1.nom === m2.nom) {
            console.log("EL MATEIX PERQUE ÉS LA MATEIXA MONEDA, ", valor_input);
            setCount(valor = valor_input);
            return;
        } else {
            console.log(m1, m2, valor_input);
            setCount(valor_input * (m2.val / m1.val));
        }
    }

    return (
        <>
            <div className="contenedor">
                <input id="valor_input" type="number" onChange={(e) => Convertir(e.target.value)} defaultValue={valor} />
                <select onChange={() => Convertir()}
                    id="moneda_1">{monedes.map(Fer_select)}
                </select>
                <select onChange={() => Convertir()}
                    id="moneda_2">{monedes.map(Fer_select)}
                </select>
                <h1>{valor}</h1>
            </div>
        </>
    )
}

export default Conversor