import { useState } from 'react'

import imgOne from './asset/11.jpg'
import img2 from './asset/bg1.jpg'
import img3 from './asset/br.jpg'
import img4 from './asset/front.png'
import img5 from './asset/br.jpg'


import Header from './component/header'
import Body from './component/body'
import ProductCard from './component/cards'
import ProductTabs from './component/buttons'
import Footer from './component/footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Header />
        <Body />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
   <ProductCard img = {imgOne} name ="charts" amount = "$100" />
   <ProductCard img = {img2} name ="Computer" amount = "$300" />
   <ProductCard img = {img3} name ="fastFood" amount = "$100" />
   <ProductCard img = {img4} name ="Screen" amount = "$100" />
   <ProductCard img = {img5} name ="Food" amount = "$500" />
        </div>
        <ProductTabs />
        <Footer />
        
      </div>
      
    </>
  )
}

export default App
