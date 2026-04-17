import { useState } from 'react' 
import './App.css' 
import CryptoJS from 'crypto-js';

function App() { 
  const [textoPlano, setTextoPlano] = useState('') 
  const [textoCifrado, setTextoCifrado] = useState('') 
  const [textoDescifrado, setTextoDescifrado] = useState('') 

  const clave = '12345678' 

  const cifrar = (texto) => { 
    return CryptoJS.AES.encrypt(texto, clave).toString(); 
  } 

  const descifrar = (texto) => { 
    const bytes = CryptoJS.AES.decrypt(texto, clave);
    return bytes.toString(CryptoJS.enc.Utf8); 
  } 

  const handleCifrar = () => { 
    const nuevoCifrado = cifrar(textoPlano);
    setTextoCifrado(nuevoCifrado);
    setTextoDescifrado(''); 
  } 

  const handleDescifrar = () => {
    const original = descifrar(textoCifrado);
    setTextoDescifrado(original); 
  } 

  return ( 
    <div className="App">

      {/* CIFRAR */}
      <h2>Cifrar</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input 
          type="text" 
          value={textoPlano} 
          onChange={(e) => setTextoPlano(e.target.value)} 
          placeholder="Escribe el texto a cifrar" 
        /> 
        <button type="button" onClick={handleCifrar}>
          Cifrar
        </button>
      </form> 

      <p>Texto cifrado: {textoCifrado}</p>

      <hr />

      {/* DESCIFRAR */}
      <h2>Descifrar</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input 
          type="text" 
          value={textoCifrado} 
          onChange={(e) => setTextoCifrado(e.target.value)} 
          placeholder="Pega el texto cifrado" 
        /> 
        <button type="button" onClick={handleDescifrar}>
          Descifrar
        </button>
      </form>

      <p>Texto descifrado: {textoDescifrado}</p>

    </div> 
  ) 
} 

export default App