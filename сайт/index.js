const articles_carts  = [
    {classname: 'first_photo', 
    title: 'Lavande', 
    text: 'A delicate and floral aperitif with notes of lavender and chamomile.', 
    link: 'Find near you'},

    {classname: 'sec_photo', 
    title: 'Primavera', 
    text: 'A refreshing and vibrant aperitif with bright citrus notes.', 
    link: 'Find near you'},

    {classname: 'third_photo', 
    title: 'Spezia', 
    text: 'A bold, spiced aperitif featuring cardamom, ginger, and cinnamon.', 
    link: 'Find near you'}
]

const article = document.getElementById('vino')

article.innerHTML = articles_carts.map(
    item => `<article>
                <div class="${item.classname}">
                    <div class="center_cl">
                        <h3>${item.title}</h3>
                    </div>
                </div>
                <p>${item.text}</p>
                <a href="">${item.link}</a>
            </article>  `,
).join('');