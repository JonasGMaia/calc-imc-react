import { useState } from "react"
import './form.css'

const Formulario = () => {
    let [massa, setMassa] = useState(0);
    let [altura, setAltura] = useState(0);

    const calculadora = () => {
        const alturaAoQuadrado = altura * altura;
        const imc = massa / alturaAoQuadrado;

        if (!isNaN(imc) || isFinite(imc)){
            if (imc < 18.5){
                return <h4>Seu IMC é {imc}. Você está abaixo do peso.</h4> 
            }
            if (imc < 25){
                return <h4>Seu IMC é {imc}. Você está com peso normal.</h4> 
            }
            if (imc < 30){
                return <h4>Seu IMC é {imc}. Você está com excesso de peso.</h4> 
            }
            if (imc >= 30){
                return <h4>Seu IMC é {imc}. Você está com obesidade.</h4> 
            }
        } else {
            return '...'
        }
    }
    

    return (
        <container className="form-container">
            <form className="form-form">
                <p className="form-labels">Peso (Kg)</p>
                <input className="form-inputs" type="number" placeholder="Ex.: 70.5" onChange={evento => setMassa(parseFloat(evento.target.value))} />
                <p className="form-labels">Altura (m)</p>
                <input className="form-inputs" type="number" placeholder="Ex.: 1.50" onChange={evento => setAltura(parseFloat(evento.target.value))} />
            </form>
            <div className="form-form">{calculadora()}</div>
        </container>
        
    )
}

export default Formulario