const art = [
    {
       shtat: 'USA', 
       text: 'The Artisanal Grocer',
       mail: 'Hello@figma.com',
       numb: '415-123-4567'
    },

    {
       shtat: 'Europe', 
       text: 'Le Marché Bio',
       mail: 'Hello@figma.com',
       numb: ''
    },

    {
       shtat: 'Asia', 
       text: 'Kurashi & Co.',
       mail: 'Hello@figma.com',
       numb: ''
    }

    
]

const article = document.getElementById('cucan')

article.innerHTML = art.map(
    item => `<div class="nuioms">
                <p>${item.shtat}</p>
                <div>
                    <p>${item.text}</p>
                    <p>${item.mail}</p>
                    <p>${item.numb}</p>
                </div>
            </div>  `,
).join('');