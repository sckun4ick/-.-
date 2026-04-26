const art = [
    {
       date: '2025', 
       title_votang: 'Best Botanical Blend'
    },

    {
       date: '2025', 
       title_votang: 'Gold Medal – Bittersweet Category'
    },

    {
       date: '2024', 
       title_votang: 'Best Sustainable Packaging'
    },

    {
       date: '2024', 
       title_votang: 'Eco-Friendly Brand of the Year'
    },

    {
       date: '2023', 
       title_votang: 'Editor`s Choice – Best Aperitif'
    },

    {
       date: '2023', 
       title_votang: "Most Elegant Bottle Design"
    },

    {
       date: '2022', 
       title_votang: "Best Low & No Alcohol Beverage"
    },
]

const article = document.getElementById('cucan')

article.innerHTML = art.map(
    item => `<div class="vutang">
                <p>${item.date}</p>
                <h2>${item.title_votang}</h2>
            </div>  `,
).join('');