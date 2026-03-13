import { useState, useEffect } from "react"
import './App.css';

function Card({ nombre, precio,imagen, agregarAlCarrito }) {
  return (
    <div className="Tarjeta-producto">
      <img src={imagen} alt={nombre}></img>
      <h2>{nombre}</h2>
      <span>Precio: S/.{precio}</span>
      <button onClick={agregarAlCarrito}>Agregar al carrito</button>
    </div>
  )
}

function App() {

  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState(0);

  const agregarAlCarrito = () => {
    setCarrito(carrito + 1)
  }

    useEffect(() => {

      const obtenerProductos = async () => {
        try {
          const respuesta = await fetch('https://fakestoreapi.com/products');
          
          if (!respuesta.ok) {
            throw new Error("Productos no encontrados");
          }
          
          const data = await respuesta.json();

          console.log(data);
          setProductos(data);
          
        } catch (error) {
          console.error("Error cargando productos")
        }
      };

      obtenerProductos();
/*
      fetch('https://fakestoreapi.com/products')

      .then(respuesta => respuesta.json())
      .then(data => {
        console.log(data)
        setProductos(data)
      }); */
    }, []);


  return (
    <>
      <header>
        <h1>Catalogo de Productos</h1>
        <span>Carrito: {carrito}</span>
      </header>
      <main>
        <section className="galeria">
          {
            // Al escribir codigo JS dentro de HTML abrir {}
            productos.map((producto) => (
              <Card
                key={producto.id}
                nombre={producto.title}
                precio={producto.price}
                imagen={producto.image}
                agregarAlCarrito={agregarAlCarrito}
              />
            ))
          }
        </section>
      </main>
    </>
  );
}

export default App
