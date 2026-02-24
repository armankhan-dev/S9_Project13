import { useState , useEffect} from 'react'

import './App.css'


function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error(err))
  }, [])


  return (
    <>
   <table border="2" className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
             <th>Price In Rupees</th>
            <th>Thumbnail</th>
            <th>return policy</th>
            <th>Ratting</th>
            <th>Shipping Details</th>
          </tr>
        </thead>

        <tbody>
          {products.filter((prod) => prod.price >= 10).map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>
              <td>{prod.price}</td>

              <td>
              <img src={prod.thumbnail} alt={prod.title} width="50" 
              style={{ cursor: "pointer" }}
              onClick={() => window.open(prod.thumbnail, "_blank")} />
              </td>
              <td>{prod.returnPolicy}</td>
              <td>{prod.rating}</td>
              <td>{prod.shippingInformation}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
        
    </>
  )
}

export default App
