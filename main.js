const actions = document.querySelectorAll(".action");
const btns = document.querySelectorAll(".act-buttons");
const loader = document.querySelector(".loader");

btns.forEach((btn, index) => {
  btn.addEventListener("click", () => {
 loader.classList.remove("hidden");

    actions.forEach((act) => act.classList.add("hidden"));
    actions[index].classList.remove("hidden");
        setTimeout(() => {
      loader.classList.add("hidden");
      actions[index].classList.remove("hidden");
    }, 900);
  });
});

async function fetchData() {
  try {
    const [res1, res2, res3] = await Promise.all([
      fetch("https://dummyjson.com/recipes"),
      fetch("https://dummyjson.com/carts"),
      fetch("https://dummyjson.com/comments"),
    ]);

    const [data1, data2, data3] = await Promise.all([
      res1.json(),
      res2.json(),
      res3.json(),
    ]);

    data1.recipes.forEach((res) => {
      actions[0].innerHTML += `
           <div
                class="bg-[#1f1f1f]/95 border border-orange-400/20
                rounded-[35px] overflow-hidden
                hover:scale-[1.02] transition duration-300
                shadow-2xl shadow-black/40"
            >

                <img
                   src = "${res.image}"
                    class="w-full h-[260px] object-cover"
                    alt=""
                >

                <div class="p-7">

                    <div class="flex items-center justify-between mb-5">

                        <span class="bg-orange-500/20 text-orange-300 px-4 py-2 rounded-full font-semibold">
                            ${res.cuisine}
                        </span>

                        <span class="text-yellow-300 text-lg font-bold">
                            ⭐${res.rating}
                        </span>

                    </div>

                    <h2 class="text-3xl font-extrabold mb-4 text-white">
                        ${res.name}
                    </h2>

                    <div class="flex flex-wrap gap-3 mb-6">

                      ${generateTags(res.tags)}

                    </div>

                    <button
                        class="w-full py-4 rounded-2xl
                        bg-orange-500 text-white
                        font-bold text-lg
                        hover:bg-orange-400
                        transition"
                    >
                        View Recipe
                    </button>

                </div>

            </div>
    `;
    });
 loader.classList.add("hidden");
    data2.carts.forEach((cart) => {
      actions[1].innerHTML += `
        <div
                class="bg-[#1f1f1f]/95 border border-orange-400/20
                rounded-[35px] p-7 shadow-2xl shadow-black/40"
            >

                <div class="flex items-center justify-between mb-7">

                    <div>
                        <h2 class="text-3xl font-bold text-white">
                            Cart #${cart.id}
                        </h2>

                        <p class="text-gray-300 text-lg">
                            ${cart.totalProducts} products
                        </p>
                    </div>

                    <div class="bg-orange-500 text-white px-5 py-3 rounded-2xl font-bold">
                       User ${cart.userId}
                    </div>

                </div>


                <!-- PRODUCT -->
                <div class="bg-[#2b2b2b] p-5 rounded-3xl flex items-center gap-5">

                    <img
                        src="${cart.products[0].thumbnail}"
                        class="w-24 h-24 rounded-2xl object-cover"
                        alt=""
                    >

                    <div class="flex-1">

                        <h3 class="text-2xl font-bold mb-2 text-white">
                            ${cart.products[0].title}
                        </h3>

                        <p class="text-gray-300">
                            Quantity: ${cart.products[0].quantity}
                        </p>

                        <p class="text-yellow-300 font-bold text-xl mt-2">
                            $ ${cart.products[0].price}
                        </p>

                    </div>

                </div>

                <!-- TOTAL -->
                <div class="mt-7 border-t border-orange-400/20 pt-5">

                    <div class="flex items-center justify-between text-2xl font-bold">

                        <span class="text-white">Total:</span>

                        <span class="text-yellow-300">
                            $ ${cart.products[0].total}
                        </span>

                    </div>

                </div>

            </div>


    `;

    });

  

    data3.comments.forEach((comm) => {
      actions[2].innerHTML += `<div
                class="bg-[#1f1f1f]/95 border border-orange-400/20
                rounded-[35px] p-7 shadow-2xl shadow-black/40
                hover:scale-[1.02] transition duration-300"
            >

                <div class="flex items-center justify-between mb-6">

                    <div>

                        <h3 class="text-2xl font-bold text-white">
                            ${comm.user.fullName}
                        </h3>

                        <p class="text-gray-300 text-lg">
                            @${comm.user.username}
                        </p>

                    </div>

                    <div class="bg-orange-500 text-white px-4 py-2 rounded-2xl font-bold">
                        ❤️ ${comm.likes}
                    </div>

                </div>

                <p class="text-xl leading-9 text-gray-200">
                   "${comm.body}"
                </p>

                <div class="mt-7 text-gray-400">
                    Post ID: ${comm.postId}
                </div>

            </div>
`;
    });

    function generateTags(tags) {
      let result = "";
      tags.forEach((tag) => {
        result += `     <span class="bg-[#2d2d2d] px-4 py-2 rounded-2xl text-gray-200">
                            ${tag}
                        </span>`;
      });

      return result;
    }
  } catch (error) {
    console.log("error");
  } finally {
    console.log("bitdi");
  }
}

fetchData();
