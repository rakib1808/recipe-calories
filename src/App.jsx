import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- tailwindcss instaling -->
    <link href="https://cdn.jsdelivr.net/npm/daisyui@4.6.0/dist/full.min.css" rel="stylesheet" type="text/css" />
    <script src="https://cdn.tailwindcss.com"></script>
    <title>Resturen Recipe</title>
  </head>
  <body>
    <header  class="py-6 px-14">
      <div id="root"></div>
      <script type="module" src="/src/main.jsx"></script>
  
      <section> 
  
        <!-- nav part -->
        <nav class="flex justify-between items-center">
          <div>
            <h2 class="text-5xl font-bold cursor-pointer hover:scale-105 hover:transition-all">Recipe Calories</h2>
          </div>
          <div class="flex gap-10 font-medium text-xl">
            <p class="cursor-pointer hover:opacity-85">Home</p>
            <p class="cursor-pointer hover:opacity-85">Recipes</p>
            <p class="cursor-pointer hover:opacity-85">About</p>
            <p class="cursor-pointer hover:opacity-85">Search</p>
          </div>
          <div class="flex items-center gap-4">  
            <input class="rounded-full border h-14 w-64 border-gray-200 shadow px-6 bg-no-repeat" type="text" placeholder= "Search Here">
            <button class="bg-[#0be58a] rounded-full h-14 w-14 flex justify-around items-center"><img src="./imge/login.png" alt=""></button>
          </div>
        </nav>
  
        <!-- banner part -->
        <div class=" hero min-h-screen mt-10 rounded-3xl" style="background-image: url(./imge/Banner.jpg)">
          <div class=" text-center text-white ">
            <h1 class="text-4xl mb-10 font-bold">Discover an exceptional cooking class tailored <br> for you!</h1>
            <p>Learn and Master Basic Programming, Data Structures, Algorithm, OOP, Database and solve 500+ <br> coding problems to become an exceptionally well world-class Programmer.</p>
  
            <div class="flex justify-center gap-10 mt-10 text-xl">
              <button class="bg-[#0be58a] hover:bg-transparent hover:border hover:border-white  rounded-3xl w-44 h-14">Explore Now</button>
              <button class="border rounded-3xl w-44 h-14"> Our Feedback</button>
            </div>  
          </div>
        </div>
      </section>
  
        <!-- Our Recipes section-->
      <section>
        <div class="text-center mt-20 mb-12">
            <h3 class="font-semibold text-6xl mb-6">Our Recipes</h3>
            <p>Lorem ipsum dolor sit amet consectetur. Proin et feugiat senectus vulputate netus pharetra rhoncus. Eget <br> urna volutpat curabitur elementum mauris aenean neque. </p>
        </div>
  
        <div class="grid grid-cols-12 gap-10 px-10">
            <div class="col-span-3 rounded-3xl bg-[#a7b8e71a] p-6 border border-gray-300">
              <img src="./imge/food1.png" alt="">
              <h3 class="font-semibold text-4xl mt-10 mb-6">Spaghetti Bolognese</h3>
              <p class="text-gray-600">Classic Italian pasta dish with savory meat sauce.</p>
              <hr class="border-t-gray-300 border-2 mt-8 mb-6">
              <h3 class="text-3xl font-semibold">Ingredients: 6</h3>
              <div class="text-gray-500 mt-8">
                <li>500g ground beef</li>
                <li class="mb-4 mt-4">1 onion, chopped</li>
                <li>2 cloves garlic, minced</li>
              </div>
              <hr class="border-t-gray-300 border-2 mt-8 mb-6">
              <div class="flex  gap-14">
                <span class="flex gap-3">
                  <img class="h-6" src="./imge/watch.png" alt="">
                <p>30 <br> minutes</p>
                </span>
                <span class="flex gap-3">
                  <img class="h-6" src="./imge/fire.png" alt="">
                  <p>600 <br> calories</p>
                </span>
              </div>
              <button class="bg-[#0be58a] hover:bg-[#57dda5] rounded-3xl w-44 h-14 font-bold text-xl text-center mt-10" onclick="myFunction1()"> Want to Cook</button>
            </div>
  
            <div class="col-span-3 rounded-3xl bg-[#a7b8e71a] p-6 border border-gray-300">
              <img src="./imge/food2.png" alt="">
              <h3 class="font-semibold text-4xl mt-10 mb-6">Chicken Caesar Salad</h3>
              <p class="text-gray-600">Classic Italian pasta dish with savory meat sauce.</p>
              <hr class="border-t-gray-300 border-2 mt-8 mb-6">
              <h3 class="text-3xl font-semibold">Ingredients: 6</h3>
              <div class="text-gray-500 mt-8">
                <li>500g ground beef</li>
                <li class="mb-4 mt-4">1 onion, chopped</li>
                <li>2 cloves garlic, minced</li>
              </div>
              <hr class="border-t-gray-300 border-2 mt-8 mb-6">
              <div class="flex  gap-14">
                <span class="flex gap-2">
                  <img class="h-6" src="./imge/watch.png" alt="">
                <p>30 <br> minutes</p>
                </span>
                <span class="flex gap-3">
                  <img class="h-6" src="./imge/fire.png" alt="">
                  <p>600 <br> calories</p>
                </span>
              </div>
              <button class="bg-[#0be58a] hover:bg-[#57dda5] rounded-3xl w-44 h-14 font-bold text-xl text-center mt-10" onclick="myFunction2()"> Want to Cook</button>
            </div>
  
            <div class="col-span-6 rounded-3xl bg-[#a7b8e71a] p-6 border border-gray-300 shadow">
              <h3 class="font-bold text-4xl text-center">Want to cook: 01</h3>
              <hr class="border-t-gray-300 border-2 mt-10 mb-8">
              <div class="ml-4 flex gap-24">
                <p>Name</p>
                <p>Time</p>
                <p>Calorise</p>
              </div>
              <div class="flex justify-around items-center mt-6">
                <p id="1"></p>
                <p id="Name"></p>
                <p id="Time"></p>
                <p id="Calorise"></p>
                <button class="bg-[#0be58a] hover:bg-[#57dda5] rounded-3xl w-36 h-10 font-normal text-xl text-center mt-10"> Preparing</button>
                </div>
      
            </div>
        </div>
      </section>
    </header>
    <script src="./javaScript.js"></script>
  </body>

  <footer class="bg-[#2428a144] text-center mt-20 rounded-3xl py-10">
    <p class="font-extrabold text-6xl mt-10 mb-8">Recipe Calories</p>
    <p class="text-gray-500 mt-4 mb-10">Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a <br> piece of classical Latin literature from 45 BC</p>
    <div class="flex justify-center gap-10">
          <a href=""><img class="h-8" src="./imge/facebook-176-svgrepo-com.svg" alt=""></a>
          <a href=""><img class="h-8" src="./imge/instagram-svgrepo-com.svg" alt=""></a>
          <a href=""><img class="h-8" src="./imge/twitter-svgrepo-com.svg" alt=""></a>
    </div>
      <h1 class="text-gray-500 mt-28">2024, All Rights Reserved. <br> @rakibhasan</h1>
  </footer>
    </>
  )
}

export default App
