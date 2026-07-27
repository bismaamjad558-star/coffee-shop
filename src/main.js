import "./style.css";

import coffeeImg from "./assets/Coffee pic.jpg";
import espresso from "./assets/expresso.jpg";
import latte from "./assets/latte.jpg";
import cappuccino from "./assets/cappucinno.jpg";

document.querySelector("#app").innerHTML = `

<header class="bg-amber-900 text-white sticky top-0 z-50 shadow-lg">

  <nav class="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

    <h1 class="text-3xl font-bold">
      ☕ Coffee House
    </h1>

  <div class="flex items-center gap-6">

  <ul class="hidden md:flex gap-8 text-lg">
    <li><a href="#home" class="hover:text-yellow-300">Home</a></li>
    <li><a href="#menu" class="hover:text-yellow-300">Menu</a></li>
    <li><a href="#about" class="hover:text-yellow-300">About</a></li>
    <li><a href="#reviews" class="hover:text-yellow-300">Reviews</a></li>
    <li><a href="#contact" class="hover:text-yellow-300">Contact</a></li>
  </ul>


  <!-- Mobile 3 Lines -->
  <div class="md:hidden flex flex-col gap-1 cursor-pointer">

    <span class="w-8 h-1 bg-white rounded"></span>
    <span class="w-8 h-1 bg-white rounded"></span>
    <span class="w-8 h-1 bg-white rounded"></span>

  </div>
  </nav>

</header>

<section id="home" class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-16">
  <div class="md:w-5/12">

    <h2 class="text-5xl font-bold text-amber-900">
      Start Your Day With
      <span class="text-orange-600">
        Fresh Coffee
      </span>
    </h2>

    <p class="text-gray-600 mt-6 text-lg">
      Enjoy premium quality coffee made from carefully selected beans.
      Freshly brewed every day.
    </p>

   
 <button class="mt-8 bg-orange-600 hover:bg-orange-700 hover:scale-105 text-white px-8 py-3 rounded-full shadow-lg transition-all duration-300">
  ☕ Order Now
</button>
  </div>


  <div class="md:w-7/12 mt-10 md:mt-0">

    <img 
  src="${coffeeImg}"
  alt="Coffee"
  class="rounded-2xl shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-500"
/>
  </div>

</section>
<section id="menu" class="fade-in ...">

  <h2 class="text-4xl font-bold text-center text-amber-900 mb-12">
    Our Coffee Menu
  </h2>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div class="bg-white rounded-2xl shadow-lg p-6 text-center 
hover:shadow-2xl hover:-translate-y-2 
transition-all duration-300">
    <img 
  src="${espresso}"
  alt="Espresso"
  class="w-full h-64 object-cover hover:scale-110 transition duration-500"
/>

      <h3 class="text-2xl font-bold text-amber-900">
        Espresso
      </h3>

      <p class="text-gray-600 mt-4">
        Strong and rich coffee with premium beans.
      </p>

      <button class="mt-5 bg-amber-800 text-white px-6 py-2 rounded-full">
        Order
      </button>

    </div>


   <div class="bg-white rounded-2xl shadow-lg p-6 text-center 
hover:shadow-2xl hover:-translate-y-2 
transition-all duration-300">
    <img 
  src="${latte}"
  alt="Latte"
  class="w-full h-64 object-cover hover:scale-110 transition duration-500""
/>

      <h3 class="text-2xl font-bold text-amber-900">
        Latte
      </h3>

      <p class="text-gray-600 mt-4">
        Smooth coffee blended with creamy milk.
      </p>

      <button class="mt-5 bg-amber-800 text-white px-6 py-2 rounded-full">
        Order
      </button>

    </div>


    <div class="bg-white rounded-2xl shadow-lg p-6 text-center 
hover:shadow-2xl hover:-translate-y-2 
transition-all duration-300">
    <img 
  src="${cappuccino}"
  alt="Cappuccino"
  class="w-full h-64 object-cover hover:scale-110 transition duration-500"
/>

      <h3 class="text-2xl font-bold text-amber-900">
        Cappuccino
      </h3>

      <p class="text-gray-600 mt-4">
        Perfect balance of coffee and foam.
      </p>
    

      <button class="mt-5 bg-amber-800 text-white px-6 py-2 rounded-full">
        Order
      </button>
      </div>

    </div>
  </div>

</section>
<section id="about" class="fade-in pt-20 pb-20 bg-white">

  <h2 class="text-4xl font-bold text-center text-amber-900 mb-12">
    Why Choose Us?
  </h2>


 
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div class="bg-amber-50 p-8 rounded-2xl shadow-lg text-center">

      <h3 class="text-2xl font-bold">
        🌱 Fresh Beans
      </h3>

      <p class="mt-4 text-gray-600">
        We use fresh and premium quality coffee beans.
      </p>

    </div>


    <div class="bg-amber-50 p-8 rounded-2xl shadow-lg text-center">

      <h3 class="text-2xl font-bold">
        🚚 Fast Delivery
      </h3>

      <p class="mt-4 text-gray-600">
        Quick delivery service at your doorstep.
      </p>

    </div>


    <div class="bg-amber-50 p-8 rounded-2xl shadow-lg text-center">

      <h3 class="text-2xl font-bold">
        ⭐ Best Quality
      </h3>

      <p class="mt-4 text-gray-600">
        Delicious coffee with amazing taste.
      </p>
</div>
    </div>


  </div>

</section>
<section id="reviews" class="fade-in ...">
  <h2 class="text-4xl font-bold text-center text-amber-900 mb-12">
    Customer Reviews
  </h2>


  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">


    <div class="bg-white p-8 rounded-2xl shadow-lg">

      <p class="text-2xl">
        ⭐⭐⭐⭐⭐
      </p>

      <p class="mt-4 text-gray-600">
        Best coffee I've ever tasted. Highly recommended!
      </p>

      <h4 class="mt-4 font-bold text-xl">
        Ali
      </h4>

    </div>


    <div class="bg-white p-8 rounded-2xl shadow-lg">

      <p class="text-2xl">
        ⭐⭐⭐⭐⭐
      </p>

      <p class="mt-4 text-gray-600">
        Amazing service and delicious coffee.
        Will order again.
      </p>

      <h4 class="mt-4 font-bold text-xl">
        Sara
      </h4>
</div>
    </div>


  </div>

</section>
<section id="contact" class="fade-in pt-20 pb-20 bg-white">

  <h2 class="text-4xl font-bold text-center text-amber-900 mb-12">
    Contact Us
  </h2>


  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">


    <div class="bg-amber-50 p-8 rounded-2xl shadow-lg">

      <h3 class="text-2xl font-bold text-amber-900">
        ☕ Coffee House
      </h3>

      <p class="mt-4 text-gray-600">
        Visit us for fresh coffee and delicious flavors.
      </p>

      <p class="mt-4">
        📍 Faisalabad, Pakistan
      </p>

      <p class="mt-2">
        📞 +92 300 1234567
      </p>

      <p class="mt-2">
        ✉ coffeehouse@gmail.com
      </p>

    </div>



    <form class="bg-white p-8 rounded-2xl shadow-lg">

      <input
        type="text"
        placeholder="Your Name"
        class="w-full border p-3 rounded-lg mb-4"
      >


      <input
        type="email"
        placeholder="Your Email"
        class="w-full border p-3 rounded-lg mb-4"
      >


      <textarea
        placeholder="Your Message"
        class="w-full border p-3 rounded-lg mb-4 h-32">
      </textarea>


      <button
        class="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full">
        Send Message
      </button>


    </form>

</div>
  </div>

</section>


<footer class="bg-amber-900 text-white py-8">

  <div class="text-center px-6">

    <h2 class="text-3xl font-bold">
      ☕ Coffee House
    </h2>

    <p class="mt-3">
      Fresh Coffee • Premium Taste • Since 2026
    </p>

    <p class="mt-6 text-sm">
      © 2026 Coffee House. All Rights Reserved.
    </p>

  </div>

</footer>
`;